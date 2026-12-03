/**
 * IDB Mastery Arena — Cloudflare Worker
 * Serves:
 *   - /api/auth/signup, /api/auth/signin (per-player PBKDF2 accounts + HMAC session tokens)
 *   - /api/analysis, /api/analysis/session (Bearer-authenticated private per-player analytics)
 *   - /api/leaderboard (public GET/POST backed by Cloudflare D1 `leaderboard` table)
 *   - Static Assets fallback for all frontend routes.
 */

const JSON_HEADERS = {
  "Content-Type": "application/json; charset=utf-8",
  "Cache-Control": "no-store"
};

const SESSION_TTL_MS = 7 * 24 * 60 * 60 * 1000;
let cachedSigningSecret = null;

function jsonResponse(payload, status = 200) {
  return new Response(JSON.stringify(payload), {
    status,
    headers: JSON_HEADERS
  });
}

function normalizePlayerKey(name) {
  return String(name || "").trim().toLowerCase().replace(/\s+/g, " ");
}

function bytesToHex(bytes) {
  return Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("");
}

function randomHex(byteLen) {
  const bytes = new Uint8Array(byteLen);
  crypto.getRandomValues(bytes);
  return bytesToHex(bytes);
}

function toBase64Url(input) {
  const bytes = typeof input === "string" ? new TextEncoder().encode(input) : new Uint8Array(input);
  let bin = "";
  for (let i = 0; i < bytes.length; i += 1) {
    bin += String.fromCharCode(bytes[i]);
  }
  return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function fromBase64UrlToBytes(b64u) {
  const b64 = b64u.replace(/-/g, "+").replace(/_/g, "/") + "===".slice((b64u.length + 3) % 4);
  const bin = atob(b64);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i += 1) {
    bytes[i] = bin.charCodeAt(i);
  }
  return bytes;
}

function timingSafeEqualHex(a, b) {
  if (typeof a !== "string" || typeof b !== "string" || a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i += 1) {
    diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return diff === 0;
}

async function hashPasscode(pin, saltHex) {
  const enc = new TextEncoder();
  const baseKey = await crypto.subtle.importKey("raw", enc.encode(String(pin)), "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits(
    { name: "PBKDF2", hash: "SHA-256", salt: enc.encode(saltHex), iterations: 10000 },
    baseKey,
    256
  );
  return bytesToHex(new Uint8Array(bits));
}

async function getSigningSecret(env) {
  if (cachedSigningSecret) return cachedSigningSecret;
  const row = await env.DB.prepare("SELECT value FROM internal_secrets WHERE key = ?")
    .bind("hmac_session_key")
    .first();

  if (row && typeof row.value === "string" && row.value.length >= 32) {
    cachedSigningSecret = row.value;
    return cachedSigningSecret;
  }

  const generated = randomHex(32);
  await env.DB.prepare("INSERT OR IGNORE INTO internal_secrets (key, value) VALUES (?, ?)")
    .bind("hmac_session_key", generated)
    .run();

  const confirmed = await env.DB.prepare("SELECT value FROM internal_secrets WHERE key = ?")
    .bind("hmac_session_key")
    .first();

  cachedSigningSecret = (confirmed && confirmed.value) || generated;
  return cachedSigningSecret;
}

async function getHmacKey(secret, usage) {
  return crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    [usage]
  );
}

async function signSessionToken(playerKey, playerName, env) {
  const secret = await getSigningSecret(env);
  const header = toBase64Url(JSON.stringify({ alg: "HS256", typ: "JWT" }));
  const payload = toBase64Url(
    JSON.stringify({
      playerKey,
      playerName,
      exp: Date.now() + SESSION_TTL_MS
    })
  );
  const signingInput = `${header}.${payload}`;
  const key = await getHmacKey(secret, "sign");
  const sig = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(signingInput));
  return `${signingInput}.${toBase64Url(sig)}`;
}

async function verifySessionRequest(request, env) {
  const auth = request.headers.get("Authorization") || "";
  if (!auth.startsWith("Bearer ")) return null;
  const token = auth.slice(7).trim();
  const parts = token.split(".");
  if (parts.length !== 3) return null;

  try {
    const [header, payloadB64, sigB64] = parts;
    const secret = await getSigningSecret(env);
    const key = await getHmacKey(secret, "verify");
    const valid = await crypto.subtle.verify(
      "HMAC",
      key,
      fromBase64UrlToBytes(sigB64),
      new TextEncoder().encode(`${header}.${payloadB64}`)
    );
    if (!valid) return null;

    const payloadJson = new TextDecoder().decode(fromBase64UrlToBytes(payloadB64));
    const payload = JSON.parse(payloadJson);
    if (!payload || typeof payload.playerKey !== "string" || Number(payload.exp) <= Date.now()) {
      return null;
    }
    return payload;
  } catch {
    return null;
  }
}

function safeJsonParse(raw, fallback) {
  try {
    const parsed = JSON.parse(raw);
    return parsed ?? fallback;
  } catch {
    return fallback;
  }
}

function formatProfileRow(row) {
  return {
    playerKey: row.player_key,
    playerName: row.player_name,
    sessionsCount: Number(row.sessions_count) || 0,
    modules: safeJsonParse(row.modules_json, {}),
    runs: safeJsonParse(row.runs_json, [])
  };
}

async function handleSignup(request, env) {
  let body;
  try {
    body = await request.json();
  } catch {
    return jsonResponse({ error: "Malformed JSON payload." }, 400);
  }

  const playerName = typeof body?.playerName === "string" ? body.playerName.trim() : "";
  const pin = typeof body?.pin === "string" ? body.pin : "";
  const playerKey = normalizePlayerKey(playerName);

  if (!playerKey || playerName.length > 48) {
    return jsonResponse({ error: "Player Name must be 1–48 characters." }, 400);
  }
  if (pin.length < 4 || pin.length > 64) {
    return jsonResponse({ error: "Passcode must be 4–64 characters." }, 400);
  }

  const existing = await env.DB.prepare("SELECT player_key FROM players WHERE player_key = ?")
    .bind(playerKey)
    .first();
  if (existing) {
    return jsonResponse(
      { error: "This Player Name is already registered. Switch to Sign In and enter your passcode." },
      409
    );
  }

  const salt = randomHex(16);
  const pinHash = await hashPasscode(pin, salt);

  await env.DB.prepare(
    `INSERT INTO players (player_key, player_name, salt, pin_hash, sessions_count, modules_json, runs_json)
     VALUES (?, ?, ?, ?, 0, '{}', '[]')`
  )
    .bind(playerKey, playerName, salt, pinHash)
    .run();

  const token = await signSessionToken(playerKey, playerName, env);
  return jsonResponse(
    {
      token,
      profile: {
        playerKey,
        playerName,
        sessionsCount: 0,
        modules: {},
        runs: []
      }
    },
    201
  );
}

async function handleSignin(request, env) {
  let body;
  try {
    body = await request.json();
  } catch {
    return jsonResponse({ error: "Malformed JSON payload." }, 400);
  }

  const playerName = typeof body?.playerName === "string" ? body.playerName.trim() : "";
  const pin = typeof body?.pin === "string" ? body.pin : "";
  const playerKey = normalizePlayerKey(playerName);

  if (!playerKey || !pin) {
    return jsonResponse({ error: "Player Name and passcode are required." }, 400);
  }

  const row = await env.DB.prepare(
    `SELECT player_key, player_name, salt, pin_hash, sessions_count, modules_json, runs_json
     FROM players WHERE player_key = ?`
  )
    .bind(playerKey)
    .first();

  if (!row) {
    return jsonResponse({ error: "Account not found. Check your Player Name or switch to Create Account." }, 401);
  }

  const computedHash = await hashPasscode(pin, row.salt);
  if (!timingSafeEqualHex(computedHash, row.pin_hash)) {
    return jsonResponse({ error: "Incorrect passcode for this account." }, 401);
  }

  const token = await signSessionToken(row.player_key, row.player_name, env);
  return jsonResponse({ token, profile: formatProfileRow(row) }, 200);
}

async function handleGetAnalysis(request, env) {
  const session = await verifySessionRequest(request, env);
  if (!session) return jsonResponse({ error: "Sign in required to view personal analysis." }, 401);

  const row = await env.DB.prepare(
    `SELECT player_key, player_name, sessions_count, modules_json, runs_json
     FROM players WHERE player_key = ?`
  )
    .bind(session.playerKey)
    .first();

  if (!row) return jsonResponse({ error: "Player profile not found." }, 404);
  return jsonResponse({ profile: formatProfileRow(row) });
}

async function handleSaveAnalysisSession(request, env) {
  const session = await verifySessionRequest(request, env);
  if (!session) return jsonResponse({ error: "Sign in required to save session analytics." }, 401);

  let body;
  try {
    body = await request.json();
  } catch {
    return jsonResponse({ error: "Malformed JSON payload." }, 400);
  }

  const row = await env.DB.prepare(
    `SELECT player_key, player_name, sessions_count, modules_json, runs_json
     FROM players WHERE player_key = ?`
  )
    .bind(session.playerKey)
    .first();

  if (!row) return jsonResponse({ error: "Player profile not found." }, 404);

  const currentModules = safeJsonParse(row.modules_json, {});
  const delta = body?.modulesDelta && typeof body.modulesDelta === "object" ? body.modulesDelta : {};
  const numericFields = [
    "total",
    "correct",
    "wrong",
    "skipped",
    "totalTimeSec",
    "fpTotal",
    "fnTotal",
    "fpQuestions",
    "fnQuestions",
    "nearMissCount"
  ];

  for (let id = 1; id <= 6; id += 1) {
    const key = String(id);
    const src = delta[key];
    if (!src || typeof src !== "object") continue;
    const dst = currentModules[key] && typeof currentModules[key] === "object" ? currentModules[key] : {};
    for (const f of numericFields) {
      dst[f] = (Number(dst[f]) || 0) + Math.max(0, Number(src[f]) || 0);
    }
    currentModules[key] = dst;
  }

  let runs = safeJsonParse(row.runs_json, []);
  if (!Array.isArray(runs)) runs = [];
  if (body?.runSummary && typeof body.runSummary === "object") {
    const summary = {
      date: String(body.runSummary.date || "").slice(0, 32),
      isPracticeDrill: Boolean(body.runSummary.isPracticeDrill),
      score: Number(body.runSummary.score) || 0,
      maxScore: Number(body.runSummary.maxScore) || 0,
      percentage: Number(body.runSummary.percentage) || 0,
      formattedTime: String(body.runSummary.formattedTime || "00:00").slice(0, 16),
      weakestModuleTitle: String(body.runSummary.weakestModuleTitle || "").slice(0, 100)
    };
    runs = [summary, ...runs].slice(0, 30);
  }

  const newSessionsCount = (Number(row.sessions_count) || 0) + 1;
  await env.DB.prepare(
    `UPDATE players
     SET sessions_count = ?, modules_json = ?, runs_json = ?, updated_at = strftime('%Y-%m-%dT%H:%M:%SZ', 'now')
     WHERE player_key = ?`
  )
    .bind(newSessionsCount, JSON.stringify(currentModules), JSON.stringify(runs), session.playerKey)
    .run();

  return jsonResponse({
    profile: {
      playerKey: row.player_key,
      playerName: row.player_name,
      sessionsCount: newSessionsCount,
      modules: currentModules,
      runs
    }
  });
}

async function handleDeleteAnalysis(request, env) {
  const session = await verifySessionRequest(request, env);
  if (!session) return jsonResponse({ error: "Sign in required to reset personal analysis." }, 401);

  await env.DB.prepare(
    `UPDATE players
     SET sessions_count = 0, modules_json = '{}', runs_json = '[]', updated_at = strftime('%Y-%m-%dT%H:%M:%SZ', 'now')
     WHERE player_key = ?`
  )
    .bind(session.playerKey)
    .run();

  return jsonResponse({ reset: true });
}

function validateLeaderboardEntry(body) {
  if (!body || typeof body !== "object") {
    return { error: "Invalid JSON payload." };
  }

  const playerName = typeof body.playerName === "string" ? body.playerName.trim() : "";
  if (!playerName || playerName.length > 48) {
    return { error: "playerName must be a non-empty string up to 48 characters." };
  }

  const score = Number(body.score);
  const maxScore = Number(body.maxScore);
  const percentage = Number(body.percentage);
  const timeSeconds = Number(body.timeSeconds);
  const formattedTime = typeof body.formattedTime === "string" ? body.formattedTime.trim() : "";
  const date = typeof body.date === "string" ? body.date.trim() : "";

  if (!Number.isInteger(maxScore) || maxScore < 1 || maxScore > 500) {
    return { error: "maxScore must be a positive integer." };
  }
  if (!Number.isInteger(score) || score < 0 || score > maxScore) {
    return { error: "score must be an integer between 0 and maxScore." };
  }
  if (!Number.isInteger(percentage) || percentage < 0 || percentage > 100) {
    return { error: "percentage must be an integer between 0 and 100." };
  }
  if (!Number.isInteger(timeSeconds) || timeSeconds < 0 || timeSeconds > 86400) {
    return { error: "timeSeconds must be a non-negative integer." };
  }
  if (!formattedTime || formattedTime.length > 16) {
    return { error: "formattedTime is required." };
  }
  if (!date || date.length > 32) {
    return { error: "date is required." };
  }

  const id =
    typeof body.id === "string" && body.id.trim().length > 0 && body.id.trim().length <= 64
      ? body.id.trim()
      : crypto.randomUUID();

  return {
    entry: { id, playerName, score, maxScore, percentage, timeSeconds, formattedTime, date }
  };
}

async function handleGetLeaderboard(env) {
  const { results } = await env.DB.prepare(
    `SELECT
       id,
       player_name AS playerName,
       score,
       max_score AS maxScore,
       percentage,
       time_seconds AS timeSeconds,
       formatted_time AS formattedTime,
       date,
       created_at AS createdAt
     FROM leaderboard
     ORDER BY percentage DESC, score DESC, time_seconds ASC, created_at ASC
     LIMIT 100`
  ).all();

  return jsonResponse({ entries: results || [] });
}

async function handlePostLeaderboard(request, env) {
  let body;
  try {
    body = await request.json();
  } catch {
    return jsonResponse({ error: "Malformed JSON request body." }, 400);
  }

  const parsed = validateLeaderboardEntry(body);
  if (parsed.error) {
    return jsonResponse({ error: parsed.error }, 400);
  }

  const e = parsed.entry;
  await env.DB.prepare(
    `INSERT INTO leaderboard (id, player_name, score, max_score, percentage, time_seconds, formatted_time, date)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?)`
  )
    .bind(e.id, e.playerName, e.score, e.maxScore, e.percentage, e.timeSeconds, e.formattedTime, e.date)
    .run();

  return jsonResponse({ entry: e }, 201);
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    try {
      if (url.pathname === "/api/health" && request.method === "GET") {
        return jsonResponse({ ok: true, service: "idb-mastery-arena" });
      }

      if (url.pathname === "/api/auth/signup" && request.method === "POST") {
        return await handleSignup(request, env);
      }
      if (url.pathname === "/api/auth/signin" && request.method === "POST") {
        return await handleSignin(request, env);
      }

      if (url.pathname === "/api/analysis") {
        if (request.method === "GET") return await handleGetAnalysis(request, env);
        if (request.method === "DELETE") return await handleDeleteAnalysis(request, env);
        return jsonResponse({ error: "Method not allowed." }, 405);
      }
      if (url.pathname === "/api/analysis/session" && request.method === "POST") {
        return await handleSaveAnalysisSession(request, env);
      }

      if (url.pathname === "/api/leaderboard") {
        if (request.method === "GET") return await handleGetLeaderboard(env);
        if (request.method === "POST") return await handlePostLeaderboard(request, env);
        return jsonResponse({ error: "Method not allowed." }, 405);
      }

      if (url.pathname.startsWith("/api/")) {
        return jsonResponse({ error: "API route not found." }, 404);
      }

      return env.ASSETS.fetch(request);
    } catch (err) {
      console.error(
        JSON.stringify({
          message: "worker request failed",
          method: request.method,
          path: url.pathname,
          error: err instanceof Error ? err.message : String(err)
        })
      );
      return jsonResponse({ error: "Internal server error." }, 500);
    }
  }
};

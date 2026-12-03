/**
 * IDB Mastery Arena — Cloudflare Worker
 * Serves /api/leaderboard backed by Cloudflare D1 (`leaderboard` table)
 * and falls back to Static Assets for all frontend routes.
 */

const JSON_HEADERS = {
  "Content-Type": "application/json; charset=utf-8",
  "Cache-Control": "no-store"
};

function jsonResponse(payload, status = 200) {
  return new Response(JSON.stringify(payload), {
    status,
    headers: JSON_HEADERS
  });
}

function validateEntry(body) {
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
    entry: {
      id,
      playerName,
      score,
      maxScore,
      percentage,
      timeSeconds,
      formattedTime,
      date
    }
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
     ORDER BY score DESC, time_seconds ASC, created_at ASC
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

  const parsed = validateEntry(body);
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

  console.log(
    JSON.stringify({
      message: "leaderboard entry saved",
      id: e.id,
      score: e.score,
      maxScore: e.maxScore,
      timeSeconds: e.timeSeconds
    })
  );

  return jsonResponse({ entry: e }, 201);
}

async function handleDeleteLeaderboard(env) {
  const result = await env.DB.prepare("DELETE FROM leaderboard").run();
  console.log(
    JSON.stringify({
      message: "leaderboard cleared",
      changes: result?.meta?.changes ?? 0
    })
  );
  return jsonResponse({ cleared: true });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    try {
      if (url.pathname === "/api/health" && request.method === "GET") {
        return jsonResponse({ ok: true, service: "idb-mastery-arena" });
      }

      if (url.pathname === "/api/leaderboard") {
        if (request.method === "GET") {
          return await handleGetLeaderboard(env);
        }
        if (request.method === "POST") {
          return await handlePostLeaderboard(request, env);
        }
        if (request.method === "DELETE") {
          return await handleDeleteLeaderboard(env);
        }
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

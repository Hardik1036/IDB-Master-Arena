/**
 * IDB Mastery Arena — Core Application Logic
 * Game state machine, Fisher-Yates 25-question sampler, All-or-Nothing MSQ grading,
 * staggered explanation renderer, live timer, and leaderboard integration.
 */
(function () {
  "use strict";

  const EXAM_QUESTION_COUNT = 25;
  const DRILL_QUESTION_COUNT = 20;
  const MARKS_PER_QUESTION = 2;
  const LEADERBOARD_KEY = "idb_mastery_arena_leaderboard_v1";
  const PROFILES_KEY = "idb_mastery_arena_profiles_v2";
  const LEGACY_ANALYTICS_KEY = "idb_mastery_arena_analytics_v1";
  const LEGACY_PLAYER_KEY = "idb_mastery_arena_last_player_v1";
  const SESSION_STORAGE_KEY = "idb_mastery_arena_session_v1";
  const OPTION_KEYS = ["A", "B", "C", "D"];

  const MODULE_META = {
    1: {
      id: 1,
      shortTitle: "Module 1: Architecture & Relational Model",
      focusTopics: "3-Level Abstraction, Data Dictionary metadata boundary, Physical vs. Logical Independence, Key hierarchy & Referential Integrity"
    },
    2: {
      id: 2,
      shortTitle: "Module 2: Relational Algebra & SQL Semantics",
      focusTopics: "RA Division/Join, 8-step SQL Pipeline, GROUP BY Iron Rule, WHERE vs. HAVING, and 3-Valued NULL Logic"
    },
    3: {
      id: 3,
      shortTitle: "Module 3: Indexing — B+ Trees & Hashing",
      focusTopics: "Secondary Index Density rule, Order-V B+ Tree split/borrow/merge, Extendable Hashing i_B = i doubling & duplicate-key overflow"
    },
    4: {
      id: 4,
      shortTitle: "Module 4: Transactions, Serializability, 2PL & Deadlocks",
      focusTopics: "Precedence Graphs (CSR), Blind Writes (VSR − CSR), ACA/Strict Hierarchy, Strict 2PL, Wait-Die/Wound-Wait original TS retention"
    },
    5: {
      id: 5,
      shortTitle: "Module 5: Deadlock-Free Protocols, Recovery & ER",
      focusTopics: "Basic TO vs. Thomas Write Rule, WAL Commit Rule, ARIES Forward Redo (repeat history) + Backward Undo (CLRs), ER schema mapping"
    },
    6: {
      id: 6,
      shortTitle: "Module 6: Distributed DBs & Two-Phase Commit",
      focusTopics: "Horizontal/Vertical Fragmentation PK invariance, Transparency layers, 2PC <ready T, L> in-doubt autonomy & Blocking Problem"
    }
  };

  const state = {
    playerName: "",
    unlockedPlayerKey: null,
    unlockedPinHash: null,
    authToken: null,
    currentProfile: null,
    authMode: "signin",
    postAuthRedirect: "landing",
    isPracticeDrill: false,
    isAnonymousDrill: false,
    drillTargetModules: [],
    examQuestions: [],
    currentIndex: 0,
    selectedOptions: new Set(),
    isSubmitted: false,
    score: 0,
    correctCount: 0,
    wrongCount: 0,
    skippedCount: 0,
    history: [], // { question, selected, status, marks, timeSpentSec, falsePositives, falseNegatives, nearMiss }
    questionStartMs: 0,
    elapsedSeconds: 0,
    timerId: null,
    latestRunId: null,
    activeReviewFilter: "all",
    confirmCallback: null
  };

  // ==================== DOM REFERENCES ====================
  const dom = {
    views: {
      landing: document.getElementById("view-landing"),
      arena: document.getElementById("view-arena"),
      results: document.getElementById("view-results"),
      signin: document.getElementById("view-signin"),
      analysis: document.getElementById("view-analysis")
    },
    brandHome: document.getElementById("brand-home"),
    bankCountPill: document.getElementById("bank-count-pill"),
    navAnalysisBtn: document.getElementById("nav-analysis-btn"),
    navLeaderboardBtn: document.getElementById("nav-leaderboard-btn"),
    navSigninBtn: document.getElementById("nav-signin-btn"),
    navUserPill: document.getElementById("nav-user-pill"),
    navUserName: document.getElementById("nav-user-name"),
    navSignoutBtn: document.getElementById("nav-signout-btn"),

    // Landing Entry Card (Guest vs Signed-In)
    entryGuestBox: document.getElementById("entry-guest-box"),
    entrySignedinBox: document.getElementById("entry-signedin-box"),
    entryPlayerName: document.getElementById("entry-player-name"),
    landingSigninBtn: document.getElementById("landing-signin-btn"),
    landingSignupBtn: document.getElementById("landing-signup-btn"),
    landingLeaderboardBtn: document.getElementById("landing-leaderboard-btn"),
    startExamBtn: document.getElementById("start-exam-btn"),
    landingAnalysisBtn: document.getElementById("landing-analysis-btn"),
    landingLeaderboardAuthBtn: document.getElementById("landing-leaderboard-auth-btn"),
    landingSignoutBtn: document.getElementById("landing-signout-btn"),
    modulesGrid: document.getElementById("modules-grid"),
    trapsCheatCard: document.getElementById("traps-cheat-card"),
    toggleTrapsBtn: document.getElementById("toggle-traps-btn"),
    trapsDrawer: document.getElementById("traps-drawer"),

    // Arena HUD & Question Card
    hudPlayerName: document.getElementById("hud-player-name"),
    hudModePill: document.getElementById("hud-mode-pill"),
    hudQuestionCounter: document.getElementById("hud-question-counter"),
    hudProgressPct: document.getElementById("hud-progress-pct"),
    hudProgressBarWrap: document.getElementById("hud-progress-bar-wrap"),
    hudProgressFill: document.getElementById("hud-progress-fill"),
    hudScore: document.getElementById("hud-score"),
    hudAccuracy: document.getElementById("hud-accuracy"),
    hudTimer: document.getElementById("hud-timer"),
    quitExamBtn: document.getElementById("quit-exam-btn"),

    questionCard: document.getElementById("question-card"),
    qModuleBadge: document.getElementById("q-module-badge"),
    qBankId: document.getElementById("q-bank-id"),
    qStem: document.getElementById("q-stem"),
    outcomeBanner: document.getElementById("outcome-banner"),
    optionsGrid: document.getElementById("options-grid"),
    actionHint: document.getElementById("action-hint"),
    preSubmitActions: document.getElementById("pre-submit-actions"),
    postSubmitActions: document.getElementById("post-submit-actions"),
    submitAnswerBtn: document.getElementById("submit-answer-btn"),
    skipQuestionBtn: document.getElementById("skip-question-btn"),
    nextQuestionBtn: document.getElementById("next-question-btn"),
    explanationPanel: document.getElementById("explanation-panel"),
    explanationList: document.getElementById("explanation-list"),

    // Results View
    resultsTierBadge: document.getElementById("results-tier-badge"),
    resultsHeadline: document.getElementById("results-headline"),
    resultsSubtext: document.getElementById("results-subtext"),
    resTotalMarks: document.getElementById("res-total-marks"),
    resAccuracy: document.getElementById("res-accuracy"),
    resTime: document.getElementById("res-time"),
    resCorrectCount: document.getElementById("res-correct-count"),
    resWrongCount: document.getElementById("res-wrong-count"),
    resSkippedCount: document.getElementById("res-skipped-count"),
    weakModuleReport: document.getElementById("weak-module-report"),
    resultsModuleBars: document.getElementById("results-module-bars"),
    resultsReviewList: document.getElementById("results-review-list"),
    playAgainBtn: document.getElementById("play-again-btn"),
    drillWeakBtn: document.getElementById("drill-weak-btn"),
    resultsAnalysisBtn: document.getElementById("results-analysis-btn"),
    resultsLeaderboardBtn: document.getElementById("results-leaderboard-btn"),
    resultsHomeBtn: document.getElementById("results-home-btn"),

    // Sign In View
    authPageTitle: document.getElementById("auth-page-title"),
    authPageSub: document.getElementById("auth-page-sub"),
    authTabSignin: document.getElementById("auth-tab-signin"),
    authTabSignup: document.getElementById("auth-tab-signup"),
    authForm: document.getElementById("auth-form"),
    authNameInput: document.getElementById("auth-name-input"),
    authPinInput: document.getElementById("auth-pin-input"),
    toggleAuthPinBtn: document.getElementById("toggle-auth-pin-btn"),
    authConfirmGroup: document.getElementById("auth-confirm-group"),
    authConfirmInput: document.getElementById("auth-confirm-input"),
    authError: document.getElementById("auth-error"),
    authSubmitBtn: document.getElementById("auth-submit-btn"),
    authBackHomeBtn: document.getElementById("auth-back-home-btn"),

    // Personal Analysis View
    analysisLockCard: document.getElementById("analysis-lock-card"),
    analysisGotoSigninBtn: document.getElementById("analysis-goto-signin-btn"),
    analysisGotoSignupBtn: document.getElementById("analysis-goto-signup-btn"),
    analysisBackHomeBtn: document.getElementById("analysis-back-home-btn"),
    analysisDashboard: document.getElementById("analysis-dashboard"),
    analysisPlayerTitle: document.getElementById("analysis-player-title"),
    analysisProfileMeta: document.getElementById("analysis-profile-meta"),
    analysisHeroSub: document.getElementById("analysis-hero-sub"),
    analysisDrillWeakBtn: document.getElementById("analysis-drill-weak-btn"),
    analysisLockBtn: document.getElementById("analysis-lock-btn"),
    analysisResetBtn: document.getElementById("analysis-reset-btn"),
    analysisKpiStrip: document.getElementById("analysis-kpi-strip"),
    analysisModuleMatrix: document.getElementById("analysis-module-matrix"),
    analysisDiagnosticsGrid: document.getElementById("analysis-diagnostics-grid"),
    analysisRunsList: document.getElementById("analysis-runs-list"),

    // Modals
    leaderboardModal: document.getElementById("leaderboard-modal"),
    leaderboardTbody: document.getElementById("leaderboard-tbody"),
    leaderboardEmpty: document.getElementById("leaderboard-empty"),
    leaderboardTable: document.getElementById("leaderboard-table"),
    closeLeaderboardBtn: document.getElementById("close-leaderboard-btn"),
    modalCloseFooterBtn: document.getElementById("modal-close-footer-btn"),

    confirmModal: document.getElementById("confirm-modal"),
    confirmTitle: document.getElementById("confirm-title"),
    confirmMessage: document.getElementById("confirm-message"),
    confirmCancelBtn: document.getElementById("confirm-cancel-btn"),
    confirmOkBtn: document.getElementById("confirm-ok-btn")
  };

  // ==================== UTILITIES ====================
  function getQuestionBank() {
    return Array.isArray(window.QUES_DATA) ? window.QUES_DATA : [];
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  /**
   * Formats question stems & explanations cleanly:
   * - Escapes raw HTML to avoid XSS/tag collision (like <Ti, X, V1, V2>)
   * - Renders fenced ```...``` blocks as styled <pre class="code-block">
   * - Renders inline `...` snippets as <code>
   * - Preserves line breaks cleanly
   */
  function formatRichText(raw) {
    const text = String(raw || "");
    const parts = text.split(/(```[\s\S]*?```)/g);

    return parts
      .map((part) => {
        if (part.startsWith("```") && part.endsWith("```")) {
          const inner = part.slice(3, -3).replace(/^\w*\n/, "").trim();
          return `<pre class="code-block"><code>${escapeHtml(inner)}</code></pre>`;
        }
        let escaped = escapeHtml(part);
        escaped = escaped.replace(/`([^`]+)`/g, "<code>$1</code>");
        escaped = escaped.replace(/\n/g, "<br>");
        return escaped;
      })
      .join("");
  }

  function formatTime(totalSeconds) {
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  }

  function fisherYatesSample(array, count) {
    const copy = array.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy.slice(0, Math.min(count, copy.length));
  }

  // ==================== NAVIGATION & MODALS ====================
  function switchView(targetName) {
    Object.entries(dom.views).forEach(([name, el]) => {
      if (name === targetName) {
        el.hidden = false;
        el.classList.add("active");
      } else {
        el.hidden = true;
        el.classList.remove("active");
      }
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function openConfirm(title, message, onConfirm) {
    dom.confirmTitle.textContent = title;
    dom.confirmMessage.textContent = message;
    state.confirmCallback = onConfirm;
    dom.confirmModal.hidden = false;
    dom.confirmModal.setAttribute("aria-hidden", "false");
    dom.confirmCancelBtn.focus();
  }

  function closeConfirm() {
    dom.confirmModal.hidden = true;
    dom.confirmModal.setAttribute("aria-hidden", "true");
    state.confirmCallback = null;
  }

  // ==================== REVISION HUB DRAWERS & TRAPS ====================
  function setModuleDrawerState(moduleId, open) {
    const card = document.querySelector(`.module-card[data-module="${moduleId}"]`);
    const drawer = document.getElementById(`drawer-mod-${moduleId}`);
    const btn = card ? card.querySelector(".btn-more-info") : null;
    if (!card || !drawer || !btn) return;

    card.classList.toggle("is-open", open);
    btn.setAttribute("aria-expanded", String(open));
    drawer.setAttribute("aria-hidden", String(!open));
    const labelSpan = btn.querySelector("span");
    if (labelSpan) {
      labelSpan.textContent = open ? "Less Info" : "More Info";
    }
  }

  function openModuleNotes(moduleId) {
    switchView("landing");
    setModuleDrawerState(moduleId, true);
    const card = document.querySelector(`.module-card[data-module="${moduleId}"]`);
    if (card) {
      window.setTimeout(() => {
        card.scrollIntoView({ behavior: "smooth", block: "center" });
      }, 60);
    }
  }

  function initRevisionDrawers() {
    if (dom.modulesGrid) {
      dom.modulesGrid.addEventListener("click", (e) => {
        const drillBtn = e.target.closest(".btn-module-drill");
        if (drillBtn) {
          const modId = Number(drillBtn.dataset.drillModule);
          if (modId >= 1 && modId <= 6) {
            const isVerifiedPlayer =
              Boolean(state.unlockedPlayerKey) &&
              normalizePlayerKey(state.playerName) === state.unlockedPlayerKey;
            startPracticeDrill(
              [modId],
              isVerifiedPlayer ? state.playerName : "Guest Practice",
              !isVerifiedPlayer
            );
          }
          return;
        }

        const btn = e.target.closest(".btn-more-info");
        if (!btn) return;
        const card = btn.closest(".module-card");
        if (!card) return;
        const isCurrentlyOpen = card.classList.contains("is-open");
        setModuleDrawerState(card.dataset.module, !isCurrentlyOpen);
      });
    }

    if (dom.toggleTrapsBtn && dom.trapsCheatCard && dom.trapsDrawer) {
      dom.toggleTrapsBtn.addEventListener("click", () => {
        const isOpen = dom.trapsCheatCard.classList.toggle("is-open");
        dom.toggleTrapsBtn.setAttribute("aria-expanded", String(isOpen));
        dom.trapsDrawer.setAttribute("aria-hidden", String(!isOpen));
        const label = dom.toggleTrapsBtn.querySelector("span");
        if (label) {
          label.textContent = isOpen ? "Collapse Top 10 Traps" : "Expand Top 10 Traps";
        }
      });
    }
  }

  // ==================== TIMER ====================
  function startTimer() {
    stopTimer();
    state.elapsedSeconds = 0;
    dom.hudTimer.textContent = "00:00";
    state.timerId = window.setInterval(() => {
      state.elapsedSeconds += 1;
      dom.hudTimer.textContent = formatTime(state.elapsedSeconds);
    }, 1000);
  }

  function stopTimer() {
    if (state.timerId !== null) {
      window.clearInterval(state.timerId);
      state.timerId = null;
    }
  }

  // ==================== EXAM & PRACTICE DRILL FLOW ====================
  function extractModuleId(moduleString) {
    const match = String(moduleString || "").match(/Module\s*(\d+)/i);
    const id = match ? Number(match[1]) : 1;
    return id >= 1 && id <= 6 ? id : 1;
  }

  function resetExamRunState(playerName, questions, isDrill, targetModules, isAnonymousDrill) {
    state.playerName = playerName;
    state.isPracticeDrill = Boolean(isDrill);
    state.isAnonymousDrill = Boolean(isAnonymousDrill);
    state.drillTargetModules = Array.isArray(targetModules) ? targetModules.slice() : [];
    state.examQuestions = questions;
    state.currentIndex = 0;
    state.selectedOptions.clear();
    state.isSubmitted = false;
    state.score = 0;
    state.correctCount = 0;
    state.wrongCount = 0;
    state.skippedCount = 0;
    state.history = [];
    state.latestRunId = null;

    if (dom.hudModePill) {
      dom.hudModePill.textContent = isDrill ? "Practice Drill • Unranked" : "Official 25-MSQ Exam";
      dom.hudModePill.classList.toggle("is-drill", Boolean(isDrill));
    }

    dom.hudPlayerName.textContent = playerName;
    switchView("arena");
    startTimer();
    renderCurrentQuestion();
  }

  function startExam(playerName) {
    const bank = getQuestionBank();
    if (bank.length === 0) return;

    const sampleSize = Math.min(EXAM_QUESTION_COUNT, bank.length);
    resetExamRunState(playerName, fisherYatesSample(bank, sampleSize), false, [], false);
  }

  function startPracticeDrill(targetModuleIds, playerNameOverride, forceAnonymous) {
    const bank = getQuestionBank();
    if (bank.length === 0) return;

    const anonymous = Boolean(forceAnonymous) || !state.unlockedPlayerKey;
    const candidateName = anonymous
      ? "Guest Practice"
      : ((playerNameOverride && String(playerNameOverride).trim()) || state.playerName || "Player");

    const targetSet = new Set(
      (Array.isArray(targetModuleIds) ? targetModuleIds : [])
        .map((n) => Number(n))
        .filter((n) => n >= 1 && n <= 6)
    );

    let sampled = [];
    if (targetSet.size === 1) {
      const onlyId = Array.from(targetSet)[0];
      const pool = bank.filter((q) => extractModuleId(q.module) === onlyId);
      sampled = fisherYatesSample(pool, Math.min(DRILL_QUESTION_COUNT, pool.length));
    } else if (targetSet.size > 1) {
      const weakPool = bank.filter((q) => targetSet.has(extractModuleId(q.module)));
      const reviewPool = bank.filter((q) => !targetSet.has(extractModuleId(q.module)));
      const weakQuota = Math.min(weakPool.length, Math.round(DRILL_QUESTION_COUNT * 0.75));
      const reviewQuota = Math.min(reviewPool.length, DRILL_QUESTION_COUNT - weakQuota);
      sampled = fisherYatesSample(
        fisherYatesSample(weakPool, weakQuota).concat(fisherYatesSample(reviewPool, reviewQuota)),
        DRILL_QUESTION_COUNT
      );
    } else {
      sampled = fisherYatesSample(bank, Math.min(DRILL_QUESTION_COUNT, bank.length));
    }

    if (sampled.length === 0) return;
    resetExamRunState(candidateName, sampled, true, Array.from(targetSet), anonymous);
  }

  function updateHud() {
    const total = state.examQuestions.length;
    const currentNum = state.currentIndex + 1;
    const maxMarks = total * MARKS_PER_QUESTION;
    const progressPct = Math.round((currentNum / total) * 100);
    const attempted = state.history.length;
    const liveAcc = attempted > 0 ? Math.round((state.correctCount / attempted) * 100) : 0;

    dom.hudQuestionCounter.textContent = `Question ${currentNum} of ${total}`;
    dom.hudProgressPct.textContent = `${progressPct}%`;
    dom.hudProgressFill.style.width = `${progressPct}%`;
    dom.hudProgressBarWrap.setAttribute("aria-valuemax", String(total));
    dom.hudProgressBarWrap.setAttribute("aria-valuenow", String(currentNum));

    dom.hudScore.textContent = `${state.score} / ${maxMarks}`;
    dom.hudAccuracy.textContent = `${liveAcc}%`;
  }

  function renderCurrentQuestion() {
    const q = state.examQuestions[state.currentIndex];
    if (!q) return;

    state.selectedOptions.clear();
    state.isSubmitted = false;
    state.questionStartMs = Date.now();

    updateHud();

    // Re-trigger card entrance animation cleanly
    dom.questionCard.style.animation = "none";
    void dom.questionCard.offsetWidth;
    dom.questionCard.style.animation = "";

    dom.qModuleBadge.textContent = q.module || "IDB Module";
    dom.qBankId.textContent = `#${String(q.id).padStart(3, "0")}`;
    dom.qStem.innerHTML = formatRichText(q.question);

    dom.outcomeBanner.hidden = true;
    dom.outcomeBanner.className = "outcome-banner";
    dom.outcomeBanner.textContent = "";
    dom.actionHint.textContent = "";

    dom.preSubmitActions.hidden = false;
    dom.postSubmitActions.hidden = true;
    dom.explanationPanel.hidden = true;
    dom.explanationList.innerHTML = "";

    const isLast = state.currentIndex === state.examQuestions.length - 1;
    dom.nextQuestionBtn.textContent = isLast ? "Finish & View Results →" : "Next Question →";

    renderOptionTiles(q);
  }

  function renderOptionTiles(q) {
    dom.optionsGrid.innerHTML = "";

    OPTION_KEYS.forEach((key) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "option-tile";
      btn.dataset.option = key;
      btn.setAttribute("aria-pressed", "false");

      btn.innerHTML = `
        <span class="option-check">${key}</span>
        <span class="option-body">
          <span class="option-text">${formatRichText(q.options[key])}</span>
        </span>
      `;

      btn.addEventListener("click", () => toggleOption(key));
      dom.optionsGrid.appendChild(btn);
    });
  }

  function toggleOption(key) {
    if (state.isSubmitted) return;
    dom.actionHint.textContent = "";

    if (state.selectedOptions.has(key)) {
      state.selectedOptions.delete(key);
    } else {
      state.selectedOptions.add(key);
    }

    const tile = dom.optionsGrid.querySelector(`.option-tile[data-option="${key}"]`);
    if (tile) {
      const selected = state.selectedOptions.has(key);
      tile.classList.toggle("is-selected", selected);
      tile.setAttribute("aria-pressed", String(selected));
    }
  }

  function gradeAndReveal(isSkipped) {
    if (state.isSubmitted) return;

    const q = state.examQuestions[state.currentIndex];
    const selectedArr = Array.from(state.selectedOptions).sort();
    const correctSet = new Set(Array.isArray(q.correct) ? q.correct : []);

    if (!isSkipped && selectedArr.length === 0) {
      dom.actionHint.textContent = "Select at least one option before submitting, or choose Skip Question.";
      return;
    }

    state.isSubmitted = true;
    dom.actionHint.textContent = "";

    let status = "wrong";
    let earnedMarks = 0;
    let falsePositives = 0;
    let falseNegatives = 0;

    if (isSkipped) {
      status = "skipped";
      state.skippedCount += 1;
      falseNegatives = correctSet.size;
    } else {
      selectedArr.forEach((opt) => {
        if (!correctSet.has(opt)) falsePositives += 1;
      });
      correctSet.forEach((opt) => {
        if (!state.selectedOptions.has(opt)) falseNegatives += 1;
      });

      const isExactMatch = falsePositives === 0 && falseNegatives === 0;
      if (isExactMatch) {
        status = "correct";
        earnedMarks = MARKS_PER_QUESTION;
        state.score += MARKS_PER_QUESTION;
        state.correctCount += 1;
      } else {
        status = "wrong";
        state.wrongCount += 1;
      }
    }

    const timeSpentSec = state.questionStartMs > 0
      ? Math.max(1, Math.round((Date.now() - state.questionStartMs) / 1000))
      : 1;
    const nearMiss = status === "wrong" && (falsePositives + falseNegatives === 1);

    state.history.push({
      question: q,
      selected: isSkipped ? [] : selectedArr,
      status,
      marks: earnedMarks,
      timeSpentSec,
      falsePositives,
      falseNegatives,
      nearMiss
    });

    updateHud();

    // Show Outcome Banner
    dom.outcomeBanner.hidden = false;
    const correctLabel = Array.from(correctSet).sort().join(", ");
    if (status === "correct") {
      dom.outcomeBanner.className = "outcome-banner is-correct";
      dom.outcomeBanner.innerHTML = `<span>Exact Match! All-or-Nothing MSQ passed.</span><span class="mono">+${MARKS_PER_QUESTION} Marks</span>`;
    } else if (status === "skipped") {
      dom.outcomeBanner.className = "outcome-banner is-skipped";
      dom.outcomeBanner.innerHTML = `<span>Question Skipped — Correct options: <strong class="mono">${correctLabel}</strong></span><span class="mono">0 Marks</span>`;
    } else {
      dom.outcomeBanner.className = "outcome-banner is-wrong";
      dom.outcomeBanner.innerHTML = `<span>Incorrect Selection — Exact answer: <strong class="mono">${correctLabel}</strong></span><span class="mono">0 Marks</span>`;
    }

    // Highlight every option tile with its exact post-submit state
    OPTION_KEYS.forEach((key) => {
      const tile = dom.optionsGrid.querySelector(`.option-tile[data-option="${key}"]`);
      if (!tile) return;

      tile.disabled = true;
      tile.classList.remove("is-selected");

      const wasSelected = !isSkipped && state.selectedOptions.has(key);
      const isCorrect = correctSet.has(key);

      let stateClass = "state-correct-unselected";
      let stateTagText = "False — Correctly Unselected";

      if (isCorrect && wasSelected) {
        stateClass = "state-correct-selected";
        stateTagText = "Correct & Selected";
      } else if (isCorrect && !wasSelected) {
        stateClass = "state-missed-correct";
        stateTagText = "Missed Correct Option";
      } else if (!isCorrect && wasSelected) {
        stateClass = "state-incorrect-selected";
        stateTagText = "Incorrectly Selected";
      }

      tile.classList.add(stateClass);
      const bodyEl = tile.querySelector(".option-body");
      if (bodyEl) {
        const tag = document.createElement("span");
        tag.className = "option-state-tag";
        tag.textContent = stateTagText;
        bodyEl.appendChild(tag);
      }
    });

    // Toggle action buttons
    dom.preSubmitActions.hidden = true;
    dom.postSubmitActions.hidden = false;

    // Render staggered animated analytical breakdown
    renderExplanations(q, correctSet);
  }

  function renderExplanations(q, correctSet) {
    dom.explanationList.innerHTML = "";
    OPTION_KEYS.forEach((key, idx) => {
      const isTrue = correctSet.has(key);
      const item = document.createElement("div");
      item.className = `exp-item ${isTrue ? "exp-true" : "exp-false"}`;
      item.style.setProperty("--stagger", String(idx));

      const rawExp = (q.explanations && q.explanations[key]) || (isTrue ? "TRUE" : "FALSE");
      item.innerHTML = `
        <div class="exp-top">
          <span class="exp-letter">Option (${key})</span>
          <span class="exp-verdict">${isTrue ? "True" : "False"}</span>
        </div>
        <div class="exp-text">${formatRichText(rawExp)}</div>
      `;
      dom.explanationList.appendChild(item);
    });

    dom.explanationPanel.hidden = false;
  }

  function advanceQuestion() {
    if (state.currentIndex < state.examQuestions.length - 1) {
      state.currentIndex += 1;
      renderCurrentQuestion();
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      finishExam();
    }
  }

  // ==================== WEAK-MODULE ANALYSIS ENGINE ====================
  function createEmptyAggregates() {
    const out = {};
    for (let id = 1; id <= 6; id += 1) {
      out[id] = {
        moduleId: id,
        moduleTitle: MODULE_META[id].shortTitle,
        total: 0,
        correct: 0,
        wrong: 0,
        skipped: 0,
        totalTimeSec: 0,
        fpTotal: 0,
        fnTotal: 0,
        fpQuestions: 0,
        fnQuestions: 0,
        nearMissCount: 0
      };
    }
    return out;
  }

  function buildModuleAggregates(historyEntries) {
    const agg = createEmptyAggregates();
    (Array.isArray(historyEntries) ? historyEntries : []).forEach((entry) => {
      if (!entry || !entry.question) return;
      const modId = extractModuleId(entry.question.module);
      const bucket = agg[modId];
      if (!bucket) return;

      bucket.total += 1;
      bucket.totalTimeSec += Number(entry.timeSpentSec) || 0;
      if (entry.status === "correct") bucket.correct += 1;
      else if (entry.status === "skipped") bucket.skipped += 1;
      else bucket.wrong += 1;

      const fp = Number(entry.falsePositives) || 0;
      const fn = Number(entry.falseNegatives) || 0;
      bucket.fpTotal += fp;
      bucket.fnTotal += fn;
      if (entry.status === "wrong" && fp > 0) bucket.fpQuestions += 1;
      if (entry.status === "wrong" && fn > 0) bucket.fnQuestions += 1;
      if (entry.nearMiss) bucket.nearMissCount += 1;
    });
    return agg;
  }

  function normalizePlayerKey(name) {
    return String(name || "").trim().toLowerCase().replace(/\s+/g, " ");
  }

  function syncFallbackHash(input) {
    let h1 = 0xdeadbeef ^ input.length;
    let h2 = 0x41c6ce57 ^ input.length;
    for (let i = 0; i < input.length; i += 1) {
      const ch = input.charCodeAt(i);
      h1 = Math.imul(h1 ^ ch, 2654435761);
      h2 = Math.imul(h2 ^ ch, 1597334677);
    }
    h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
    h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
    return (h2 >>> 0).toString(16).padStart(8, "0") + (h1 >>> 0).toString(16).padStart(8, "0");
  }

  async function hashPasscode(pin, playerKey) {
    const material = `idb-arena-v2:${normalizePlayerKey(playerKey)}:${String(pin || "")}`;
    try {
      if (typeof window !== "undefined" && window.crypto && window.crypto.subtle && typeof TextEncoder !== "undefined") {
        const bytes = new TextEncoder().encode(material);
        const digest = await window.crypto.subtle.digest("SHA-256", bytes);
        return Array.from(new Uint8Array(digest))
          .map((b) => b.toString(16).padStart(2, "0"))
          .join("");
      }
    } catch (_) {
      // Fallback below
    }
    return `fb_${syncFallbackHash(material)}`;
  }

  function loadAllProfiles() {
    try {
      const raw = localStorage.getItem(PROFILES_KEY);
      if (!raw) return {};
      const parsed = JSON.parse(raw);
      return parsed && typeof parsed === "object" && !Array.isArray(parsed) ? parsed : {};
    } catch (_) {
      return {};
    }
  }

  function saveAllProfiles(profilesMap) {
    try {
      localStorage.setItem(PROFILES_KEY, JSON.stringify(profilesMap));
    } catch (_) {
      // Ignore storage quota errors
    }
  }

  function hydrateProfileModules(rawModules) {
    const base = createEmptyAggregates();
    if (rawModules && typeof rawModules === "object") {
      for (let id = 1; id <= 6; id += 1) {
        if (rawModules[id]) {
          base[id] = { ...base[id], ...rawModules[id], moduleId: id, moduleTitle: MODULE_META[id].shortTitle };
        }
      }
    }
    return base;
  }

  function getPlayerProfile(playerKey) {
    const key = normalizePlayerKey(playerKey);
    if (!key) return null;
    const all = loadAllProfiles();
    const record = all[key];
    if (!record || typeof record !== "object") return null;
    return {
      playerKey: key,
      playerName: record.playerName || key,
      pinHash: record.pinHash || null,
      sessionsCount: Number(record.sessionsCount) || 0,
      modules: hydrateProfileModules(record.modules),
      runs: Array.isArray(record.runs) ? record.runs : []
    };
  }

  async function verifyOrCreatePlayerProfile(playerName, pin, requireExisting) {
    const cleanName = String(playerName || "").trim();
    const cleanPin = String(pin || "");
    const key = normalizePlayerKey(cleanName);
    if (!key) return { ok: false, error: "Please enter a valid Player Name." };
    if (cleanPin.length < 4) return { ok: false, error: "Passcode must be at least 4 characters." };

    const computedHash = await hashPasscode(cleanPin, key);
    const existing = getPlayerProfile(key);

    if (existing && existing.pinHash) {
      if (existing.pinHash !== computedHash) {
        return {
          ok: false,
          error: "Incorrect passcode for this Player Name. Enter your own passcode or use a unique Player Name."
        };
      }
      return { ok: true, profile: existing, pinHash: computedHash };
    }

    if (requireExisting && !existing) {
      return {
        ok: false,
        error: "No saved analysis profile found for this Player Name yet. Complete an exam or practice drill first."
      };
    }

    const all = loadAllProfiles();
    const fresh = existing || {
      playerName: cleanName,
      pinHash: computedHash,
      sessionsCount: 0,
      modules: createEmptyAggregates(),
      runs: []
    };
    fresh.pinHash = computedHash;
    all[key] = fresh;
    saveAllProfiles(all);

    return { ok: true, profile: getPlayerProfile(key), pinHash: computedHash };
  }

  function saveSessionToPlayerProfile(playerKey, playerName, pinHash, historyEntries, runSummary) {
    const key = normalizePlayerKey(playerKey);
    if (!key) return null;

    const all = loadAllProfiles();
    const existing = getPlayerProfile(key) || {
      playerName: String(playerName || key).trim(),
      pinHash: pinHash || null,
      sessionsCount: 0,
      modules: createEmptyAggregates(),
      runs: []
    };

    const sessionAgg = buildModuleAggregates(historyEntries);
    for (let id = 1; id <= 6; id += 1) {
      const dst = existing.modules[id];
      const src = sessionAgg[id];
      dst.total += src.total;
      dst.correct += src.correct;
      dst.wrong += src.wrong;
      dst.skipped += src.skipped;
      dst.totalTimeSec += src.totalTimeSec;
      dst.fpTotal += src.fpTotal;
      dst.fnTotal += src.fnTotal;
      dst.fpQuestions += src.fpQuestions;
      dst.fnQuestions += src.fnQuestions;
      dst.nearMissCount += src.nearMissCount;
    }

    existing.playerName = String(playerName || existing.playerName).trim();
    if (pinHash) existing.pinHash = pinHash;
    existing.sessionsCount += 1;
    if (runSummary) {
      existing.runs = [runSummary].concat(Array.isArray(existing.runs) ? existing.runs : []).slice(0, 30);
    }

    all[key] = {
      playerName: existing.playerName,
      pinHash: existing.pinHash,
      sessionsCount: existing.sessionsCount,
      modules: existing.modules,
      runs: existing.runs
    };
    saveAllProfiles(all);
    return existing;
  }

  function resetPlayerProfile(playerKey) {
    const key = normalizePlayerKey(playerKey);
    if (!key) return;
    const all = loadAllProfiles();
    if (Object.prototype.hasOwnProperty.call(all, key)) {
      delete all[key];
      saveAllProfiles(all);
    }
  }

  function persistSessionToBrowser() {
    try {
      if (state.unlockedPlayerKey && state.playerName) {
        sessionStorage.setItem(
          SESSION_STORAGE_KEY,
          JSON.stringify({
            playerKey: state.unlockedPlayerKey,
            playerName: state.playerName,
            authToken: state.authToken || null,
            pinHash: state.unlockedPinHash || null
          })
        );
      } else {
        sessionStorage.removeItem(SESSION_STORAGE_KEY);
      }
    } catch (_) {
      // Ignore storage errors
    }
  }

  function restoreSessionFromBrowser() {
    try {
      const raw = sessionStorage.getItem(SESSION_STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw);
      if (parsed && parsed.playerKey && parsed.playerName) {
        state.unlockedPlayerKey = parsed.playerKey;
        state.playerName = parsed.playerName;
        state.authToken = parsed.authToken || null;
        state.unlockedPinHash = parsed.pinHash || null;
        if (!isApiAvailable()) {
          state.currentProfile = getPlayerProfile(state.unlockedPlayerKey);
        }
      }
    } catch (_) {
      // Ignore
    }
  }

  function syncAuthUI() {
    const signedIn = Boolean(state.unlockedPlayerKey && state.playerName);
    if (dom.navSigninBtn) dom.navSigninBtn.hidden = signedIn;
    if (dom.navUserPill) dom.navUserPill.hidden = !signedIn;
    if (dom.navUserName) dom.navUserName.textContent = state.playerName || "Player";

    if (dom.entryGuestBox) dom.entryGuestBox.hidden = signedIn;
    if (dom.entrySignedinBox) dom.entrySignedinBox.hidden = !signedIn;
    if (dom.entryPlayerName) dom.entryPlayerName.textContent = state.playerName || "Player";
  }

  function lockPersonalProfile() {
    state.unlockedPlayerKey = null;
    state.unlockedPinHash = null;
    state.authToken = null;
    state.currentProfile = null;
    state.playerName = "";
    persistSessionToBrowser();
    syncAuthUI();
  }

  function setAuthMode(mode) {
    state.authMode = mode === "signup" ? "signup" : "signin";
    const isSignup = state.authMode === "signup";
    if (dom.authTabSignin) {
      dom.authTabSignin.classList.toggle("active", !isSignup);
      dom.authTabSignin.setAttribute("aria-selected", String(!isSignup));
    }
    if (dom.authTabSignup) {
      dom.authTabSignup.classList.toggle("active", isSignup);
      dom.authTabSignup.setAttribute("aria-selected", String(isSignup));
    }
    if (dom.authConfirmGroup) dom.authConfirmGroup.hidden = !isSignup;
    if (dom.authConfirmInput) dom.authConfirmInput.required = isSignup;
    if (dom.authPageTitle) {
      dom.authPageTitle.textContent = isSignup ? "Create Your Player Account" : "Sign In to IDB Mastery Arena";
    }
    if (dom.authSubmitBtn) {
      dom.authSubmitBtn.textContent = isSignup ? "Create Account & Continue" : "Sign In & Continue";
    }
    if (dom.authPinInput) {
      dom.authPinInput.setAttribute("autocomplete", isSignup ? "new-password" : "current-password");
    }
    if (dom.authError) dom.authError.textContent = "";
  }

  function openSignInPage(mode, postRedirect) {
    state.postAuthRedirect = postRedirect || "landing";
    setAuthMode(mode || "signin");
    if (dom.authForm) dom.authForm.reset();
    if (dom.authPinInput) dom.authPinInput.type = "password";
    if (dom.toggleAuthPinBtn) dom.toggleAuthPinBtn.textContent = "Show";
    switchView("signin");
    if (dom.authNameInput) dom.authNameInput.focus();
  }

  async function authenticatePlayer(mode, playerName, pin) {
    const cleanName = String(playerName || "").trim();
    const cleanPin = String(pin || "");
    if (!cleanName) return { ok: false, error: "Please enter your Player Name." };
    if (cleanPin.length < 4) return { ok: false, error: "Passcode must be at least 4 characters." };

    if (isApiAvailable()) {
      const endpoint = mode === "signup" ? "/api/auth/signup" : "/api/auth/signin";
      try {
        const res = await fetch(endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ playerName: cleanName, pin: cleanPin })
        });
        const data = await res.json();
        if (!res.ok) {
          return { ok: false, error: data?.error || "Authentication failed." };
        }
        return {
          ok: true,
          token: data.token,
          profile: {
            playerKey: data.profile.playerKey,
            playerName: data.profile.playerName,
            sessionsCount: Number(data.profile.sessionsCount) || 0,
            modules: hydrateProfileModules(data.profile.modules),
            runs: Array.isArray(data.profile.runs) ? data.profile.runs : []
          }
        };
      } catch (_) {
        // Fallback below only if network unreachable
      }
    }

    const resLocal = await verifyOrCreatePlayerProfile(cleanName, cleanPin, mode === "signin");
    if (!resLocal.ok) return resLocal;
    return {
      ok: true,
      token: null,
      pinHash: resLocal.pinHash,
      profile: resLocal.profile
    };
  }

  async function fetchActivePlayerProfile() {
    if (!state.unlockedPlayerKey) return null;

    if (isApiAvailable() && state.authToken) {
      try {
        const res = await fetch("/api/analysis", {
          headers: { Authorization: `Bearer ${state.authToken}` },
          cache: "no-store"
        });
        if (res.status === 401) {
          lockPersonalProfile();
          return null;
        }
        if (res.ok) {
          const data = await res.json();
          if (data?.profile) {
            state.currentProfile = {
              playerKey: data.profile.playerKey,
              playerName: data.profile.playerName,
              sessionsCount: Number(data.profile.sessionsCount) || 0,
              modules: hydrateProfileModules(data.profile.modules),
              runs: Array.isArray(data.profile.runs) ? data.profile.runs : []
            };
            return state.currentProfile;
          }
        }
      } catch (_) {
        // Fallback below
      }
    }

    state.currentProfile = getPlayerProfile(state.unlockedPlayerKey) || state.currentProfile;
    return state.currentProfile;
  }

  async function persistSessionAnalytics(historyEntries, runSummary) {
    if (!state.unlockedPlayerKey || state.isAnonymousDrill) return;

    const deltaAgg = buildModuleAggregates(historyEntries);
    if (isApiAvailable() && state.authToken) {
      try {
        const res = await fetch("/api/analysis/session", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${state.authToken}`
          },
          body: JSON.stringify({ modulesDelta: deltaAgg, runSummary })
        });
        if (res.ok) {
          const data = await res.json();
          if (data?.profile) {
            state.currentProfile = {
              playerKey: data.profile.playerKey,
              playerName: data.profile.playerName,
              sessionsCount: Number(data.profile.sessionsCount) || 0,
              modules: hydrateProfileModules(data.profile.modules),
              runs: Array.isArray(data.profile.runs) ? data.profile.runs : []
            };
          }
          return;
        }
      } catch (_) {
        // Fallback below
      }
    }

    saveSessionToPlayerProfile(state.unlockedPlayerKey, state.playerName, state.unlockedPinHash, historyEntries, runSummary);
    state.currentProfile = getPlayerProfile(state.unlockedPlayerKey);
  }

  async function resetActivePlayerAnalytics() {
    if (!state.unlockedPlayerKey) return;
    if (isApiAvailable() && state.authToken) {
      try {
        const res = await fetch("/api/analysis", {
          method: "DELETE",
          headers: { Authorization: `Bearer ${state.authToken}` }
        });
        if (res.ok) {
          if (state.currentProfile) {
            state.currentProfile.sessionsCount = 0;
            state.currentProfile.modules = createEmptyAggregates();
            state.currentProfile.runs = [];
          }
          return;
        }
      } catch (_) {
        // Fallback below
      }
    }
    resetPlayerProfile(state.unlockedPlayerKey);
    if (state.currentProfile) {
      state.currentProfile.sessionsCount = 0;
      state.currentProfile.modules = createEmptyAggregates();
      state.currentProfile.runs = [];
    }
  }

  function analyzeModules(aggByModule) {
    let totalAttempted = 0;
    let totalCorrectAll = 0;
    let totalTimeAll = 0;

    for (let id = 1; id <= 6; id += 1) {
      const b = aggByModule[id];
      if (!b || b.total <= 0) continue;
      totalAttempted += b.total;
      totalCorrectAll += b.correct;
      totalTimeAll += b.totalTimeSec;
    }

    const globalAvgTimeSec = totalAttempted > 0 ? totalTimeAll / totalAttempted : 0;
    const globalAccuracy = totalAttempted > 0 ? Math.round((totalCorrectAll / totalAttempted) * 100) : 0;

    const evaluated = [];
    const untested = [];

    for (let id = 1; id <= 6; id += 1) {
      const b = aggByModule[id];
      if (!b || b.total <= 0) {
        untested.push({ moduleId: id, moduleTitle: MODULE_META[id].shortTitle });
        continue;
      }

      const accuracy = Math.round((b.correct / b.total) * 100);
      const errorRate = ((b.wrong + b.skipped) / b.total) * 100;
      const skipRate = Math.round((b.skipped / b.total) * 100);
      const avgTimeSec = Math.round(b.totalTimeSec / b.total);
      const timeRatio = globalAvgTimeSec > 0 ? avgTimeSec / globalAvgTimeSec : 1;
      const timePenalty = avgTimeSec > 20 && timeRatio > 1.25
        ? Math.min(15, Math.round((timeRatio - 1) * 20))
        : 0;

      const weaknessScore = Math.min(100, Math.round(0.70 * errorRate + 0.15 * skipRate + timePenalty));
      const confidence = b.total >= 5 ? "High Sample" : b.total >= 3 ? "Moderate Sample" : "Early Signal";

      let tierKey = "strong";
      let tierLabel = "Strong Mastery";
      if (accuracy < 50 || weaknessScore >= 55) {
        tierKey = "critical";
        tierLabel = "Critical Weakness";
      } else if (accuracy < 75 || weaknessScore >= 30) {
        tierKey = "practice";
        tierLabel = "Needs Practice";
      }

      let rootCauseTag = "Consistent Mastery";
      let diagnosis = `Scored ${b.correct}/${b.total} (${accuracy}%) with crisp distractor rejection (${avgTimeSec}s avg/question).`;

      if (tierKey !== "strong") {
        if (skipRate >= 35) {
          rootCauseTag = "High Skip Rate";
          diagnosis = `Skipped ${b.skipped}/${b.total} questions (${skipRate}%) due to unfamiliar definitions or edge-case hesitation.`;
        } else if (b.wrong > 0 && b.fpTotal > b.fnTotal) {
          rootCauseTag = "MSQ Trap Susceptibility";
          diagnosis = `Selected ${b.fpTotal} plausible false distractor${b.fpTotal > 1 ? "s" : ""} across ${b.fpQuestions} missed question${b.fpQuestions > 1 ? "s" : ""}. Double-check negative boundary proofs.`;
        } else if (b.wrong > 0 && b.fnTotal > b.fpTotal) {
          rootCauseTag = "Incomplete Option Recall";
          diagnosis = `Missed ${b.fnTotal} valid statement${b.fnTotal > 1 ? "s" : ""} under All-or-Nothing grading (${b.nearMissCount} single-option near miss${b.nearMissCount === 1 ? "" : "es"}).`;
        } else if (b.nearMissCount >= Math.max(1, Math.ceil(b.wrong / 2)) && b.wrong > 0) {
          rootCauseTag = "All-or-Nothing Near Misses";
          diagnosis = `${b.nearMissCount} wrong answer${b.nearMissCount > 1 ? "s" : ""} missed full marks by just 1 option (${avgTimeSec}s avg/q).`;
        } else if (timePenalty >= 6) {
          rootCauseTag = "Concept Speed Bottleneck";
          diagnosis = `Low precision (${accuracy}%) combined with slow pace (${avgTimeSec}s vs ${Math.round(globalAvgTimeSec)}s overall avg).`;
        } else {
          rootCauseTag = "Mixed Concept Gaps";
          diagnosis = `Accuracy ${accuracy}% (${b.wrong} incorrect, ${b.skipped} skipped); revisit lecture invariants before retaking.`;
        }
      } else if (timePenalty >= 8) {
        rootCauseTag = "Accuracy Strong • Pace Slow";
        diagnosis = `High accuracy (${accuracy}%) but took ${avgTimeSec}s/question — practice timed drills to build speed.`;
      }

      evaluated.push({
        moduleId: id,
        moduleTitle: MODULE_META[id].shortTitle,
        focusTopics: MODULE_META[id].focusTopics,
        total: b.total,
        correct: b.correct,
        wrong: b.wrong,
        skipped: b.skipped,
        accuracy,
        skipRate,
        avgTimeSec,
        fpTotal: b.fpTotal,
        fnTotal: b.fnTotal,
        nearMissCount: b.nearMissCount,
        weaknessScore,
        confidence,
        tierKey,
        tierLabel,
        rootCauseTag,
        diagnosis
      });
    }

    evaluated.sort((a, b) => {
      if (b.weaknessScore !== a.weaknessScore) return b.weaknessScore - a.weaknessScore;
      if (a.accuracy !== b.accuracy) return a.accuracy - b.accuracy;
      return b.total - a.total;
    });

    const weakIds = evaluated.filter((m) => m.tierKey !== "strong").map((m) => m.moduleId);
    const primaryWeak = evaluated.length > 0 && evaluated[0].tierKey !== "strong" ? evaluated[0] : null;

    return {
      totalAttempted,
      globalAccuracy,
      globalAvgTimeSec: Math.round(globalAvgTimeSec),
      evaluated,
      untested,
      weakIds,
      primaryWeak
    };
  }

  function renderDiagnosticCardsHtml(evaluated) {
    return evaluated
      .map(
        (m) => `
          <article class="diag-mod-card tier-${m.tierKey}">
            <div class="diag-mod-top">
              <div>
                <div class="diag-mod-title">${escapeHtml(m.moduleTitle)}</div>
                <span class="muted-text" style="font-size:11.5px;">${escapeHtml(m.confidence)} • Avg ${m.avgTimeSec}s/q</span>
              </div>
              <span class="diag-tier-badge">${escapeHtml(m.tierLabel)}</span>
            </div>
            <div class="diag-metrics-row">
              <span class="diag-metric-chip mono">Weakness: ${m.weaknessScore}/100</span>
              <span class="diag-metric-chip mono">${m.correct}/${m.total} (${m.accuracy}%)</span>
              <span class="diag-metric-chip">${escapeHtml(m.rootCauseTag)}</span>
            </div>
            <p class="diag-cause-text">${escapeHtml(m.diagnosis)}</p>
            <p class="diag-cause-text"><strong>Revise:</strong> ${escapeHtml(m.focusTopics)}</p>
            <div class="diag-card-actions">
              <button type="button" class="btn-link-subtle" data-open-notes="${m.moduleId}">Open Module ${m.moduleId} Notes →</button>
              <button type="button" class="btn-module-drill" data-radar-drill="${m.moduleId}">Drill Module ${m.moduleId}</button>
            </div>
          </article>
        `
      )
      .join("");
  }

  async function renderAnalysisView() {
    if (!dom.analysisLockCard || !dom.analysisDashboard) return;

    if (!state.unlockedPlayerKey) {
      dom.analysisLockCard.hidden = false;
      dom.analysisDashboard.hidden = true;
      return;
    }

    const profile = (await fetchActivePlayerProfile()) || state.currentProfile;
    if (!profile) {
      dom.analysisLockCard.hidden = false;
      dom.analysisDashboard.hidden = true;
      return;
    }

    dom.analysisLockCard.hidden = true;
    dom.analysisDashboard.hidden = false;

    const report = analyzeModules(profile.modules);
    const byId = new Map(report.evaluated.map((m) => [m.moduleId, m]));
    const weakest = report.evaluated[0] || null;
    const strongest = report.evaluated.length > 0 ? report.evaluated[report.evaluated.length - 1] : null;
    const nearMissSum = report.evaluated.reduce((acc, m) => acc + m.nearMissCount, 0);

    dom.analysisPlayerTitle.textContent = `${profile.playerName} — Personal Analysis`;
    dom.analysisProfileMeta.textContent = `${profile.sessionsCount} Completed Run${profile.sessionsCount === 1 ? "" : "s"} • ${report.totalAttempted} MSQs Evaluated`;
    dom.analysisHeroSub.textContent = "Private cumulative analytics strictly isolated to your verified profile.";

    if (dom.analysisDrillWeakBtn) {
      if (report.weakIds.length > 0) {
        dom.analysisDrillWeakBtn.hidden = false;
        dom.analysisDrillWeakBtn.textContent = `Drill ${report.weakIds.length} Weak Module${report.weakIds.length > 1 ? "s" : ""} (Unranked)`;
        dom.analysisDrillWeakBtn.dataset.targetMods = report.weakIds.join(",");
      } else {
        dom.analysisDrillWeakBtn.hidden = true;
      }
    }

    dom.analysisKpiStrip.innerHTML = `
      <div class="diag-kpi">
        <span class="diag-kpi-label">Cumulative Precision</span>
        <span class="diag-kpi-val mono">${report.totalAttempted > 0 ? `${report.globalAccuracy}%` : "—"}</span>
      </div>
      <div class="diag-kpi">
        <span class="diag-kpi-label">Weakest Module</span>
        <span class="diag-kpi-val">${weakest ? escapeHtml(weakest.moduleTitle.replace(/^Module \d+:\s*/, "M" + weakest.moduleId + ": ")) : "—"}</span>
      </div>
      <div class="diag-kpi">
        <span class="diag-kpi-label">Strongest Module</span>
        <span class="diag-kpi-val">${strongest ? escapeHtml(strongest.moduleTitle.replace(/^Module \d+:\s*/, "M" + strongest.moduleId + ": ")) : "—"}</span>
      </div>
      <div class="diag-kpi">
        <span class="diag-kpi-label">Weak / Borderline Modules</span>
        <span class="diag-kpi-val mono">${report.weakIds.length} / 6</span>
      </div>
      <div class="diag-kpi">
        <span class="diag-kpi-label">Avg Time &amp; Near Misses</span>
        <span class="diag-kpi-val mono">${report.globalAvgTimeSec}s/q • ${nearMissSum} near</span>
      </div>
    `;

    // All 6-Module Matrix
    const matrixCards = [];
    for (let id = 1; id <= 6; id += 1) {
      const m = byId.get(id);
      const shortName = MODULE_META[id].shortTitle.replace(/^Module \d+:\s*/, "");
      if (!m) {
        matrixCards.push(`
          <div class="matrix-tile tier-untested">
            <div class="matrix-tile-top">
              <div>
                <div class="matrix-mod-num">Module ${id}</div>
                <div class="matrix-mod-title">${escapeHtml(shortName)}</div>
              </div>
              <span class="diag-tier-badge" style="background:var(--bg-code);color:var(--text-muted);">Untested</span>
            </div>
            <div class="matrix-bar-track"><div class="matrix-bar-fill" style="width:0%;"></div></div>
            <div class="matrix-tile-stats"><span>0 MSQs answered</span><span class="mono">—</span></div>
            <div class="diag-card-actions">
              <button type="button" class="btn-link-subtle" data-open-notes="${id}">Notes →</button>
              <button type="button" class="btn-module-drill" data-radar-drill="${id}">Start Module ${id}</button>
            </div>
          </div>
        `);
      } else {
        matrixCards.push(`
          <div class="matrix-tile tier-${m.tierKey}">
            <div class="matrix-tile-top">
              <div>
                <div class="matrix-mod-num">Module ${id}</div>
                <div class="matrix-mod-title">${escapeHtml(shortName)}</div>
              </div>
              <span class="diag-tier-badge">${escapeHtml(m.tierLabel)}</span>
            </div>
            <div class="matrix-bar-track"><div class="matrix-bar-fill" style="width:${m.accuracy}%;"></div></div>
            <div class="matrix-tile-stats">
              <span class="mono">${m.correct}/${m.total} (${m.accuracy}%)</span>
              <span class="mono">Weakness ${m.weaknessScore}/100</span>
            </div>
            <div class="diag-card-actions">
              <button type="button" class="btn-link-subtle" data-open-notes="${id}">Notes →</button>
              <button type="button" class="btn-module-drill" data-radar-drill="${id}">Drill</button>
            </div>
          </div>
        `);
      }
    }
    dom.analysisModuleMatrix.innerHTML = matrixCards.join("");

    if (report.evaluated.length === 0) {
      dom.analysisDiagnosticsGrid.innerHTML = `<p class="muted-text">No questions answered in your personal profile yet. Start an exam or drill any module above to populate weak-module diagnostics.</p>`;
    } else {
      dom.analysisDiagnosticsGrid.innerHTML = renderDiagnosticCardsHtml(report.evaluated);
    }

    if (!profile.runs || profile.runs.length === 0) {
      dom.analysisRunsList.innerHTML = `<p class="muted-text">No completed sessions recorded for this profile yet.</p>`;
    } else {
      dom.analysisRunsList.innerHTML = profile.runs
        .map(
          (run) => `
            <div class="run-history-row">
              <div class="run-history-left">
                <span class="run-history-title">${run.isPracticeDrill ? "Unranked Practice Drill" : "Official 25-MSQ Exam"} • ${escapeHtml(run.date || "—")}</span>
                <span class="run-history-meta">Weakest in session: ${escapeHtml(run.weakestModuleTitle || "All Balanced")}</span>
              </div>
              <div class="run-history-metrics">
                <span class="diag-metric-chip mono"><strong>${run.score}</strong> / ${run.maxScore} (${run.percentage}%)</span>
                <span class="diag-metric-chip mono">${escapeHtml(run.formattedTime || "00:00")}</span>
              </div>
            </div>
          `
        )
        .join("");
    }
  }

  function openAnalysisPage() {
    switchView("analysis");
    void renderAnalysisView();
  }

  function renderWeakModuleReport() {
    if (!dom.weakModuleReport) return;

    const agg = buildModuleAggregates(state.history);
    const report = analyzeModules(agg);

    if (dom.drillWeakBtn) {
      if (report.weakIds.length > 0 && !state.isAnonymousDrill) {
        dom.drillWeakBtn.hidden = false;
        dom.drillWeakBtn.textContent = `Drill ${report.weakIds.length} Weak Module${report.weakIds.length > 1 ? "s" : ""} (Unranked)`;
        dom.drillWeakBtn.dataset.targetMods = report.weakIds.join(",");
      } else {
        dom.drillWeakBtn.hidden = true;
      }
    }

    const weakest = report.evaluated[0] || null;
    const strongest = report.evaluated.length > 0 ? report.evaluated[report.evaluated.length - 1] : null;
    const nearMissSum = report.evaluated.reduce((acc, m) => acc + m.nearMissCount, 0);

    const cardsHtml = renderDiagnosticCardsHtml(report.evaluated);
    const untestedHtml = report.untested.length > 0
      ? `<p class="muted-text" style="margin-top:12px;font-size:12.5px;">Not sampled in this run: ${report.untested.map((u) => escapeHtml(u.moduleTitle)).join(" • ")}</p>`
      : "";

    dom.weakModuleReport.innerHTML = `
      <div class="diag-header">
        <div>
          <span class="section-kicker">Session Diagnostic Report • Strictly Private</span>
          <h3>Weak-Module Root-Cause Analysis (This Run)</h3>
          <p class="muted-text">Ranks modules by composite Weakness Index combining accuracy deficit (70%), skip hesitation (15%), and time-cost penalty (up to 15 pts), plus option-level false-positive vs. missed-option telemetry.</p>
        </div>
      </div>

      <div class="diag-summary-strip">
        <div class="diag-kpi">
          <span class="diag-kpi-label">Weakest Module</span>
          <span class="diag-kpi-val">${weakest ? escapeHtml(weakest.moduleTitle.replace(/^Module \d+:\s*/, "M" + weakest.moduleId + ": ")) : "—"}</span>
        </div>
        <div class="diag-kpi">
          <span class="diag-kpi-label">Strongest Module</span>
          <span class="diag-kpi-val">${strongest ? escapeHtml(strongest.moduleTitle.replace(/^Module \d+:\s*/, "M" + strongest.moduleId + ": ")) : "—"}</span>
        </div>
        <div class="diag-kpi">
          <span class="diag-kpi-label">Avg Time / Question</span>
          <span class="diag-kpi-val mono">${report.globalAvgTimeSec}s</span>
        </div>
        <div class="diag-kpi">
          <span class="diag-kpi-label">All-or-Nothing Near Misses</span>
          <span class="diag-kpi-val mono">${nearMissSum} Qs (1-opt off)</span>
        </div>
      </div>

      <div class="weakness-cards-grid">${cardsHtml}</div>
      ${untestedHtml}
    `;
  }

  // ==================== RESULTS & LEADERBOARD ====================
  function finishExam() {
    stopTimer();
    const totalQuestions = state.examQuestions.length;
    const maxScore = totalQuestions * MARKS_PER_QUESTION;
    const percentage = maxScore > 0 ? Math.round((state.score / maxScore) * 100) : 0;
    const formattedTime = formatTime(state.elapsedSeconds);
    const dateLabel = new Date().toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric"
    });

    const sessionReport = analyzeModules(buildModuleAggregates(state.history));
    const weakestInRun = sessionReport.primaryWeak ? sessionReport.primaryWeak.moduleTitle : "All Balanced";

    if (state.unlockedPlayerKey && !state.isAnonymousDrill) {
      void persistSessionAnalytics(state.history, {
        date: dateLabel,
        isPracticeDrill: state.isPracticeDrill,
        score: state.score,
        maxScore,
        percentage,
        formattedTime,
        weakestModuleTitle: weakestInRun
      });
    }

    if (!state.isPracticeDrill) {
      const runId =
        typeof crypto !== "undefined" && typeof crypto.randomUUID === "function"
          ? crypto.randomUUID()
          : `${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;

      const runRecord = {
        id: runId,
        playerName: state.playerName,
        score: state.score,
        maxScore,
        percentage,
        timeSeconds: state.elapsedSeconds,
        formattedTime,
        date: dateLabel
      };
      state.latestRunId = runRecord.id;
      void saveLeaderboardEntry(runRecord);
    }

    // Populate Results Scorecard
    let tier = "Keep Practicing";
    let headline = `Solid Effort, ${state.playerName}!`;
    if (percentage >= 90) {
      tier = "IIT Topper Tier";
      headline = `Outstanding Mastery, ${state.playerName}!`;
    } else if (percentage >= 75) {
      tier = "Honors Distinction";
      headline = `Strong Command of IDB, ${state.playerName}!`;
    } else if (percentage >= 50) {
      tier = "Solid Foundation";
      headline = `Good Progress, ${state.playerName}!`;
    }

    dom.resultsTierBadge.textContent = state.isPracticeDrill ? `Unranked Practice Drill • ${tier}` : tier;
    dom.resultsHeadline.textContent = headline;
    dom.resultsSubtext.textContent = state.isPracticeDrill
      ? `Targeted unranked drill across ${totalQuestions} MSQs complete.${state.isAnonymousDrill ? "" : " Saved strictly to your private Personal Analysis profile."}`
      : `Evaluated across ${totalQuestions} randomly sampled MSQs under strict all-or-nothing grading (+2 / 0 marks).`;

    if (dom.resultsAnalysisBtn) {
      dom.resultsAnalysisBtn.hidden = Boolean(state.isAnonymousDrill);
    }
    if (dom.playAgainBtn) {
      dom.playAgainBtn.hidden = Boolean(state.isAnonymousDrill);
    }

    dom.resTotalMarks.textContent = String(state.score);
    const denomEl = dom.resTotalMarks.nextElementSibling;
    if (denomEl) denomEl.textContent = `out of ${maxScore} Marks`;

    dom.resAccuracy.textContent = `${percentage}%`;
    dom.resTime.textContent = formattedTime;
    dom.resCorrectCount.textContent = String(state.correctCount);
    dom.resWrongCount.textContent = String(state.wrongCount);
    dom.resSkippedCount.textContent = String(state.skippedCount);

    renderWeakModuleReport();
    renderModuleBreakdown();
    state.activeReviewFilter = "all";
    syncReviewFilterButtons();
    renderReviewList("all");

    switchView("results");
  }

  function renderModuleBreakdown() {
    const map = new Map();
    state.history.forEach((entry) => {
      const mod = entry.question.module || "General";
      if (!map.has(mod)) {
        map.set(mod, { total: 0, correct: 0 });
      }
      const stat = map.get(mod);
      stat.total += 1;
      if (entry.status === "correct") stat.correct += 1;
    });

    const sortedModules = Array.from(map.entries()).sort((a, b) => a[0].localeCompare(b[0]));
    dom.resultsModuleBars.innerHTML = "";

    sortedModules.forEach(([modName, stat]) => {
      const pct = stat.total > 0 ? Math.round((stat.correct / stat.total) * 100) : 0;
      const row = document.createElement("div");
      row.className = "mod-bar-row";
      row.innerHTML = `
        <div class="mod-bar-top">
          <span>${escapeHtml(modName)}</span>
          <span class="mono">${stat.correct}/${stat.total} (${pct}%)</span>
        </div>
        <div class="mod-bar-track">
          <div class="mod-bar-fill" style="width: ${pct}%;"></div>
        </div>
      `;
      dom.resultsModuleBars.appendChild(row);
    });
  }

  function syncReviewFilterButtons() {
    document.querySelectorAll(".filter-chip").forEach((chip) => {
      const filter = chip.dataset.filter;
      chip.classList.toggle("active", filter === state.activeReviewFilter);
      if (filter === "all") {
        chip.textContent = `All (${state.history.length})`;
      } else if (filter === "wrong") {
        chip.textContent = `Incorrect / Skipped (${state.wrongCount + state.skippedCount})`;
      } else if (filter === "correct") {
        chip.textContent = `Correct (${state.correctCount})`;
      }
    });
  }

  function renderReviewList(filter) {
    dom.resultsReviewList.innerHTML = "";

    const filtered = state.history
      .map((item, idx) => ({ ...item, num: idx + 1 }))
      .filter((item) => {
        if (filter === "correct") return item.status === "correct";
        if (filter === "wrong") return item.status === "wrong" || item.status === "skipped";
        return true;
      });

    if (filtered.length === 0) {
      dom.resultsReviewList.innerHTML = `<p class="muted-text">No questions match this filter.</p>`;
      return;
    }

    filtered.forEach((item) => {
      const details = document.createElement("details");
      details.className = "review-item";

      let pillClass = "pill-wrong";
      let pillText = "0 Marks • Incorrect";
      if (item.status === "correct") {
        pillClass = "pill-correct";
        pillText = `+${MARKS_PER_QUESTION} Marks • Correct`;
      } else if (item.status === "skipped") {
        pillClass = "pill-skipped";
        pillText = "0 Marks • Skipped";
      }

      const yourPick = item.selected.length > 0 ? item.selected.join(", ") : "None";
      const truePick = (item.question.correct || []).slice().sort().join(", ");

      const expRows = OPTION_KEYS.map((k) => {
        const optText = item.question.options[k];
        const expText = (item.question.explanations && item.question.explanations[k]) || "";
        return `
          <div class="review-exp-line">
            <strong>(${k})</strong> ${formatRichText(optText)}<br>
            <span class="muted-text">${formatRichText(expText)}</span>
          </div>
        `;
      }).join("");

      details.innerHTML = `
        <summary>
          <div class="review-item-left">
            <span class="mono">#${item.num}</span>
            <span class="review-q-title">${escapeHtml(item.question.question)}</span>
          </div>
          <span class="review-status-pill ${pillClass}">${pillText}</span>
        </summary>
        <div class="review-body">
          <div class="review-meta-line">
            <span><strong>Module:</strong> ${escapeHtml(item.question.module)}</span>
            <span><strong>Your Answer:</strong> <span class="mono">${escapeHtml(yourPick)}</span></span>
            <span><strong>Correct Answer:</strong> <span class="mono">${escapeHtml(truePick)}</span></span>
          </div>
          <p style="margin-bottom: 10px;">${formatRichText(item.question.question)}</p>
          <div class="review-exp-grid">${expRows}</div>
        </div>
      `;

      dom.resultsReviewList.appendChild(details);
    });
  }

  // ==================== LEADERBOARD PERSISTENCE (D1 + LOCAL FALLBACK) ====================
  function sortLeaderboard(list) {
    return list.slice().sort((a, b) => {
      if (b.percentage !== a.percentage) return b.percentage - a.percentage;
      if (b.score !== a.score) return b.score - a.score;
      return a.timeSeconds - b.timeSeconds;
    });
  }

  function loadLocalLeaderboard() {
    try {
      const raw = localStorage.getItem(LEADERBOARD_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (_) {
      return [];
    }
  }

  function saveLocalLeaderboardEntry(entry) {
    const list = loadLocalLeaderboard();
    list.push(entry);
    try {
      localStorage.setItem(LEADERBOARD_KEY, JSON.stringify(sortLeaderboard(list)));
    } catch (_) {
      // Ignore storage quota errors
    }
  }

  function isApiAvailable() {
    return window.location.protocol === "http:" || window.location.protocol === "https:";
  }

  async function loadLeaderboard() {
    if (isApiAvailable()) {
      try {
        const res = await fetch("/api/leaderboard", { cache: "no-store" });
        if (res.ok) {
          const data = await res.json();
          if (Array.isArray(data.entries)) {
            return sortLeaderboard(data.entries);
          }
        }
      } catch (_) {
        // Fallback to localStorage if API unreachable
      }
    }
    return sortLeaderboard(loadLocalLeaderboard());
  }

  async function saveLeaderboardEntry(entry) {
    if (isApiAvailable()) {
      try {
        const res = await fetch("/api/leaderboard", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(entry)
        });
        if (res.ok) return;
      } catch (_) {
        // Fallback to localStorage below
      }
    }
    saveLocalLeaderboardEntry(entry);
  }

  async function openLeaderboard() {
    dom.leaderboardTbody.innerHTML = "";
    dom.leaderboardTable.hidden = true;
    dom.leaderboardEmpty.hidden = false;
    dom.leaderboardEmpty.innerHTML = "<p>Loading leaderboard...</p>";

    dom.leaderboardModal.hidden = false;
    dom.leaderboardModal.setAttribute("aria-hidden", "false");

    const list = await loadLeaderboard();

    if (list.length === 0) {
      dom.leaderboardTable.hidden = true;
      dom.leaderboardEmpty.hidden = false;
      dom.leaderboardEmpty.innerHTML =
        "<p>No completed exams yet. Be the first to set a benchmark in the IDB Mastery Arena!</p>";
      return;
    }

    dom.leaderboardTable.hidden = false;
    dom.leaderboardEmpty.hidden = true;

    list.forEach((row, index) => {
      const rank = index + 1;
      const isLatest = state.latestRunId && row.id === state.latestRunId;
      const tr = document.createElement("tr");
      if (isLatest) tr.classList.add("is-latest-run");

      const rankClass = rank <= 3 ? `rank-badge rank-${rank}` : "rank-badge";
      tr.innerHTML = `
        <td class="lb-rank" data-label="Rank"><span class="${rankClass}">#${rank}</span></td>
        <td class="lb-player" data-label="Player"><span class="lb-player-name">${escapeHtml(row.playerName)}</span>${isLatest ? '<span class="latest-tag">Latest</span>' : ""}</td>
        <td class="mono" data-label="Score"><strong>${row.score}</strong> / ${row.maxScore}</td>
        <td class="mono" data-label="Accuracy">${row.percentage}%</td>
        <td class="mono" data-label="Time">${escapeHtml(row.formattedTime)}</td>
        <td data-label="Date">${escapeHtml(row.date || "—")}</td>
      `;
      dom.leaderboardTbody.appendChild(tr);
    });
  }

  function closeLeaderboard() {
    dom.leaderboardModal.hidden = true;
    dom.leaderboardModal.setAttribute("aria-hidden", "true");
  }

  // ==================== EVENT BINDINGS ====================
  function bindEvents() {
    // Landing Guest vs Signed-In Actions
    if (dom.landingSigninBtn) {
      dom.landingSigninBtn.addEventListener("click", () => openSignInPage("signin", "landing"));
    }
    if (dom.landingSignupBtn) {
      dom.landingSignupBtn.addEventListener("click", () => openSignInPage("signup", "landing"));
    }
    if (dom.startExamBtn) {
      dom.startExamBtn.addEventListener("click", () => {
        if (!state.unlockedPlayerKey || !state.playerName) {
          openSignInPage("signin", "exam");
          return;
        }
        startExam(state.playerName);
      });
    }
    if (dom.navSigninBtn) {
      dom.navSigninBtn.addEventListener("click", () => openSignInPage("signin", "landing"));
    }
    if (dom.navSignoutBtn) {
      dom.navSignoutBtn.addEventListener("click", () => {
        lockPersonalProfile();
        switchView("landing");
      });
    }
    if (dom.landingSignoutBtn) {
      dom.landingSignoutBtn.addEventListener("click", () => {
        lockPersonalProfile();
        switchView("landing");
      });
    }
    if (dom.landingLeaderboardAuthBtn) {
      dom.landingLeaderboardAuthBtn.addEventListener("click", openLeaderboard);
    }

    // Dedicated Sign In / Create Account Page
    if (dom.authTabSignin) {
      dom.authTabSignin.addEventListener("click", () => setAuthMode("signin"));
    }
    if (dom.authTabSignup) {
      dom.authTabSignup.addEventListener("click", () => setAuthMode("signup"));
    }
    if (dom.toggleAuthPinBtn && dom.authPinInput) {
      dom.toggleAuthPinBtn.addEventListener("click", () => {
        const show = dom.authPinInput.type === "password";
        dom.authPinInput.type = show ? "text" : "password";
        dom.toggleAuthPinBtn.textContent = show ? "Hide" : "Show";
      });
    }
    if (dom.authBackHomeBtn) {
      dom.authBackHomeBtn.addEventListener("click", () => switchView("landing"));
    }
    if (dom.authForm) {
      dom.authForm.addEventListener("submit", async (e) => {
        e.preventDefault();
        const name = dom.authNameInput ? dom.authNameInput.value.trim() : "";
        const pin = dom.authPinInput ? dom.authPinInput.value : "";
        const confirmPin = dom.authConfirmInput ? dom.authConfirmInput.value : "";

        if (!name) {
          if (dom.authError) dom.authError.textContent = "Please enter your Player Name.";
          if (dom.authNameInput) dom.authNameInput.focus();
          return;
        }
        if (pin.length < 4) {
          if (dom.authError) dom.authError.textContent = "Passcode must be at least 4 characters.";
          if (dom.authPinInput) dom.authPinInput.focus();
          return;
        }
        if (state.authMode === "signup" && pin !== confirmPin) {
          if (dom.authError) dom.authError.textContent = "Passcodes do not match.";
          if (dom.authConfirmInput) dom.authConfirmInput.focus();
          return;
        }

        if (dom.authSubmitBtn) dom.authSubmitBtn.disabled = true;
        if (dom.authError) dom.authError.textContent = "";

        const result = await authenticatePlayer(state.authMode, name, pin);
        if (dom.authSubmitBtn) dom.authSubmitBtn.disabled = false;

        if (!result.ok) {
          if (dom.authError) dom.authError.textContent = result.error;
          return;
        }

        state.unlockedPlayerKey = result.profile.playerKey;
        state.playerName = result.profile.playerName;
        state.authToken = result.token || null;
        state.unlockedPinHash = result.pinHash || null;
        state.currentProfile = result.profile;
        persistSessionToBrowser();
        syncAuthUI();

        const dest = state.postAuthRedirect;
        state.postAuthRedirect = "landing";
        if (dest === "exam") {
          startExam(state.playerName);
        } else if (dest === "analysis") {
          openAnalysisPage();
        } else {
          switchView("landing");
        }
      });
    }

    // Arena buttons
    dom.submitAnswerBtn.addEventListener("click", () => gradeAndReveal(false));
    dom.skipQuestionBtn.addEventListener("click", () => gradeAndReveal(true));
    dom.nextQuestionBtn.addEventListener("click", advanceQuestion);

    dom.quitExamBtn.addEventListener("click", () => {
      openConfirm(
        "Quit Active Exam?",
        "Your current exam progress will not be saved to the leaderboard. Return to the Revision Hub?",
        () => {
          stopTimer();
          switchView("landing");
        }
      );
    });

    dom.brandHome.addEventListener("click", () => {
      if (!dom.views.arena.hidden) {
        dom.quitExamBtn.click();
      } else {
        switchView("landing");
      }
    });

    dom.brandHome.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        dom.brandHome.click();
      }
    });

    // Results buttons
    dom.playAgainBtn.addEventListener("click", () => startExam(state.playerName));
    if (dom.drillWeakBtn) {
      dom.drillWeakBtn.addEventListener("click", () => {
        const mods = (dom.drillWeakBtn.dataset.targetMods || "")
          .split(",")
          .filter(Boolean)
          .map(Number);
        startPracticeDrill(mods, state.playerName, false);
      });
    }
    if (dom.resultsAnalysisBtn) {
      dom.resultsAnalysisBtn.addEventListener("click", openAnalysisPage);
    }
    dom.resultsHomeBtn.addEventListener("click", () => switchView("landing"));
    dom.resultsLeaderboardBtn.addEventListener("click", openLeaderboard);

    // Personal Analysis navigation & sign-in/reset controls
    if (dom.navAnalysisBtn) {
      dom.navAnalysisBtn.addEventListener("click", () => {
        if (!dom.views.arena.hidden) {
          openConfirm(
            "Leave Active Exam?",
            "Your current exam progress will be discarded. Switch to Personal Analysis?",
            () => {
              stopTimer();
              openAnalysisPage();
            }
          );
        } else {
          openAnalysisPage();
        }
      });
    }
    if (dom.landingAnalysisBtn) {
      dom.landingAnalysisBtn.addEventListener("click", openAnalysisPage);
    }
    if (dom.analysisGotoSigninBtn) {
      dom.analysisGotoSigninBtn.addEventListener("click", () => openSignInPage("signin", "analysis"));
    }
    if (dom.analysisGotoSignupBtn) {
      dom.analysisGotoSignupBtn.addEventListener("click", () => openSignInPage("signup", "analysis"));
    }
    if (dom.analysisBackHomeBtn) {
      dom.analysisBackHomeBtn.addEventListener("click", () => switchView("landing"));
    }

    if (dom.analysisLockBtn) {
      dom.analysisLockBtn.addEventListener("click", () => {
        lockPersonalProfile();
        switchView("landing");
      });
    }

    if (dom.analysisResetBtn) {
      dom.analysisResetBtn.addEventListener("click", () => {
        if (!state.unlockedPlayerKey) return;
        openConfirm(
          "Delete Your Private Analysis?",
          "This clears your personal weak-module diagnostics and run history while keeping your login account. Other players and the Leaderboard are unaffected.",
          async () => {
            await resetActivePlayerAnalytics();
            await renderAnalysisView();
          }
        );
      });
    }

    if (dom.analysisDrillWeakBtn) {
      dom.analysisDrillWeakBtn.addEventListener("click", () => {
        const mods = (dom.analysisDrillWeakBtn.dataset.targetMods || "")
          .split(",")
          .filter(Boolean)
          .map(Number);
        startPracticeDrill(mods, state.playerName, false);
      });
    }

    // Weak-module report & Personal Analysis interactive delegations
    function handleDiagnosticClicks(e) {
      const notesBtn = e.target.closest("[data-open-notes]");
      if (notesBtn) {
        openModuleNotes(notesBtn.dataset.openNotes);
        return;
      }

      const singleDrill = e.target.closest("[data-radar-drill]");
      if (singleDrill) {
        startPracticeDrill([Number(singleDrill.dataset.radarDrill)], state.playerName, state.isAnonymousDrill);
      }
    }

    if (dom.weakModuleReport) {
      dom.weakModuleReport.addEventListener("click", handleDiagnosticClicks);
    }
    if (dom.analysisModuleMatrix) {
      dom.analysisModuleMatrix.addEventListener("click", handleDiagnosticClicks);
    }
    if (dom.analysisDiagnosticsGrid) {
      dom.analysisDiagnosticsGrid.addEventListener("click", handleDiagnosticClicks);
    }

    // Review filter chips
    document.querySelectorAll(".filter-chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        state.activeReviewFilter = chip.dataset.filter || "all";
        syncReviewFilterButtons();
        renderReviewList(state.activeReviewFilter);
      });
    });

    // Leaderboard modal triggers
    dom.navLeaderboardBtn.addEventListener("click", openLeaderboard);
    dom.landingLeaderboardBtn.addEventListener("click", openLeaderboard);
    dom.closeLeaderboardBtn.addEventListener("click", closeLeaderboard);
    dom.modalCloseFooterBtn.addEventListener("click", closeLeaderboard);

    dom.leaderboardModal.addEventListener("click", (e) => {
      if (e.target === dom.leaderboardModal) closeLeaderboard();
    });

    // Confirm modal buttons
    dom.confirmCancelBtn.addEventListener("click", closeConfirm);
    dom.confirmOkBtn.addEventListener("click", () => {
      const cb = state.confirmCallback;
      closeConfirm();
      if (typeof cb === "function") cb();
    });
    dom.confirmModal.addEventListener("click", (e) => {
      if (e.target === dom.confirmModal) closeConfirm();
    });

    // Escape key closes open modals
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        if (!dom.confirmModal.hidden) closeConfirm();
        else if (!dom.leaderboardModal.hidden) closeLeaderboard();
      }
    });
  }

  // ==================== INITIALIZATION ====================
  function init() {
    const bank = getQuestionBank();
    if (dom.bankCountPill) {
      dom.bankCountPill.textContent = `${bank.length} MSQs Loaded`;
    }
    const ruleBankCount = document.getElementById("rule-bank-count");
    if (ruleBankCount) {
      ruleBankCount.textContent = String(bank.length);
    }
    const footerBankInfo = document.getElementById("footer-bank-info");
    if (footerBankInfo) {
      footerBankInfo.textContent = `${bank.length} MSQs • Cloudflare Workers & D1`;
    }

    // Clean up any legacy unisolated single-bucket storage so no player's data leaks on load
    try {
      localStorage.removeItem(LEGACY_ANALYTICS_KEY);
      localStorage.removeItem(LEGACY_PLAYER_KEY);
    } catch (_) {
      // Ignore
    }

    initRevisionDrawers();
    restoreSessionFromBrowser();
    syncAuthUI();
    bindEvents();
    switchView("landing");

    // Expose pure analytical helpers for deterministic testing / diagnostics
    window.IDBWeaknessAnalyzer = {
      extractModuleId,
      buildModuleAggregates,
      analyzeModules,
      normalizePlayerKey,
      hashPasscode,
      verifyOrCreatePlayerProfile,
      saveSessionToPlayerProfile,
      getPlayerProfile
    };
  }

  init();
})();

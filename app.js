/**
 * IDB Mastery Arena — Core Application Logic
 * Game state machine, Fisher-Yates 50-question sampler, All-or-Nothing MSQ grading,
 * staggered explanation renderer, live timer, and localStorage leaderboard.
 */
(function () {
  "use strict";

  const EXAM_QUESTION_COUNT = 50;
  const MARKS_PER_QUESTION = 2;
  const LEADERBOARD_KEY = "idb_mastery_arena_leaderboard_v1";
  const LAST_PLAYER_KEY = "idb_mastery_arena_last_player_v1";
  const OPTION_KEYS = ["A", "B", "C", "D"];

  const state = {
    playerName: "",
    examQuestions: [],
    currentIndex: 0,
    selectedOptions: new Set(),
    isSubmitted: false,
    score: 0,
    correctCount: 0,
    wrongCount: 0,
    skippedCount: 0,
    history: [], // { question, selected: string[], status: 'correct'|'wrong'|'skipped', marks: number }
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
      results: document.getElementById("view-results")
    },
    brandHome: document.getElementById("brand-home"),
    bankCountPill: document.getElementById("bank-count-pill"),
    navLeaderboardBtn: document.getElementById("nav-leaderboard-btn"),
    landingLeaderboardBtn: document.getElementById("landing-leaderboard-btn"),
    startExamForm: document.getElementById("start-exam-form"),
    playerNameInput: document.getElementById("player-name-input"),
    playerNameError: document.getElementById("player-name-error"),
    modulesGrid: document.getElementById("modules-grid"),

    // Arena HUD & Question Card
    hudPlayerName: document.getElementById("hud-player-name"),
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
    resultsModuleBars: document.getElementById("results-module-bars"),
    resultsReviewList: document.getElementById("results-review-list"),
    playAgainBtn: document.getElementById("play-again-btn"),
    resultsLeaderboardBtn: document.getElementById("results-leaderboard-btn"),
    resultsHomeBtn: document.getElementById("results-home-btn"),

    // Modals
    leaderboardModal: document.getElementById("leaderboard-modal"),
    leaderboardTbody: document.getElementById("leaderboard-tbody"),
    leaderboardEmpty: document.getElementById("leaderboard-empty"),
    leaderboardTable: document.getElementById("leaderboard-table"),
    closeLeaderboardBtn: document.getElementById("close-leaderboard-btn"),
    modalCloseFooterBtn: document.getElementById("modal-close-footer-btn"),
    clearLeaderboardBtn: document.getElementById("clear-leaderboard-btn"),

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

  // ==================== REVISION HUB DRAWERS ====================
  function initRevisionDrawers() {
    if (!dom.modulesGrid) return;
    dom.modulesGrid.addEventListener("click", (e) => {
      const btn = e.target.closest(".btn-more-info");
      if (!btn) return;
      const card = btn.closest(".module-card");
      const drawerId = btn.getAttribute("aria-controls");
      const drawer = drawerId ? document.getElementById(drawerId) : null;
      if (!card || !drawer) return;

      const isOpen = card.classList.toggle("is-open");
      btn.setAttribute("aria-expanded", String(isOpen));
      drawer.setAttribute("aria-hidden", String(!isOpen));
      const labelSpan = btn.querySelector("span");
      if (labelSpan) {
        labelSpan.textContent = isOpen ? "Less Info" : "More Info";
      }
    });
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

  // ==================== EXAM FLOW ====================
  function startExam(playerName) {
    const bank = getQuestionBank();
    if (bank.length === 0) {
      dom.playerNameError.textContent = "Question bank (ques_data.js) is empty. Please load questions first.";
      return;
    }

    const sampleSize = Math.min(EXAM_QUESTION_COUNT, bank.length);
    state.playerName = playerName;
    state.examQuestions = fisherYatesSample(bank, sampleSize);
    state.currentIndex = 0;
    state.selectedOptions.clear();
    state.isSubmitted = false;
    state.score = 0;
    state.correctCount = 0;
    state.wrongCount = 0;
    state.skippedCount = 0;
    state.history = [];
    state.latestRunId = null;

    try {
      localStorage.setItem(LAST_PLAYER_KEY, playerName);
    } catch (_) {
      // Ignore storage quota errors
    }

    dom.hudPlayerName.textContent = playerName;
    switchView("arena");
    startTimer();
    renderCurrentQuestion();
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

    if (isSkipped) {
      status = "skipped";
      state.skippedCount += 1;
    } else {
      const isExactMatch =
        selectedArr.length === correctSet.size &&
        selectedArr.every((opt) => correctSet.has(opt));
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

    state.history.push({
      question: q,
      selected: isSkipped ? [] : selectedArr,
      status,
      marks: earnedMarks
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

  // ==================== RESULTS & LEADERBOARD ====================
  function finishExam() {
    stopTimer();
    const totalQuestions = state.examQuestions.length;
    const maxScore = totalQuestions * MARKS_PER_QUESTION;
    const percentage = maxScore > 0 ? Math.round((state.score / maxScore) * 100) : 0;
    const formattedTime = formatTime(state.elapsedSeconds);

    // Save to persistent D1 leaderboard (with localStorage fallback if offline/file://)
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
      date: new Date().toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric"
      })
    };
    state.latestRunId = runRecord.id;
    void saveLeaderboardEntry(runRecord);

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

    dom.resultsTierBadge.textContent = tier;
    dom.resultsHeadline.textContent = headline;
    dom.resultsSubtext.textContent = `Evaluated across ${totalQuestions} randomly sampled MSQs under strict all-or-nothing grading (+2 / 0 marks).`;

    dom.resTotalMarks.textContent = String(state.score);
    const denomEl = dom.resTotalMarks.nextElementSibling;
    if (denomEl) denomEl.textContent = `out of ${maxScore} Marks`;

    dom.resAccuracy.textContent = `${percentage}%`;
    dom.resTime.textContent = formattedTime;
    dom.resCorrectCount.textContent = String(state.correctCount);
    dom.resWrongCount.textContent = String(state.wrongCount);
    dom.resSkippedCount.textContent = String(state.skippedCount);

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

  async function clearAllLeaderboardEntries() {
    if (isApiAvailable()) {
      try {
        await fetch("/api/leaderboard", { method: "DELETE" });
      } catch (_) {
        // Ignore network error and clear local fallback too
      }
    }
    try {
      localStorage.removeItem(LEADERBOARD_KEY);
    } catch (_) {
      // Ignore
    }
  }

  async function openLeaderboard() {
    dom.leaderboardTbody.innerHTML = "";
    dom.leaderboardTable.hidden = true;
    dom.leaderboardEmpty.hidden = false;
    dom.leaderboardEmpty.innerHTML = "<p>Loading leaderboard...</p>";
    dom.clearLeaderboardBtn.disabled = true;

    dom.leaderboardModal.hidden = false;
    dom.leaderboardModal.setAttribute("aria-hidden", "false");

    const list = await loadLeaderboard();

    if (list.length === 0) {
      dom.leaderboardTable.hidden = true;
      dom.leaderboardEmpty.hidden = false;
      dom.leaderboardEmpty.innerHTML =
        "<p>No completed exams yet. Be the first to set a benchmark in the IDB Mastery Arena!</p>";
      dom.clearLeaderboardBtn.disabled = true;
      return;
    }

    dom.leaderboardTable.hidden = false;
    dom.leaderboardEmpty.hidden = true;
    dom.clearLeaderboardBtn.disabled = false;

    list.forEach((row, index) => {
      const rank = index + 1;
      const isLatest = state.latestRunId && row.id === state.latestRunId;
      const tr = document.createElement("tr");
      if (isLatest) tr.classList.add("is-latest-run");

      const rankClass = rank <= 3 ? `rank-badge rank-${rank}` : "rank-badge";
      tr.innerHTML = `
        <td><span class="${rankClass}">#${rank}</span></td>
        <td>${escapeHtml(row.playerName)}${isLatest ? '<span class="latest-tag">Latest</span>' : ""}</td>
        <td class="mono"><strong>${row.score}</strong> / ${row.maxScore}</td>
        <td class="mono">${row.percentage}%</td>
        <td class="mono">${escapeHtml(row.formattedTime)}</td>
        <td>${escapeHtml(row.date || "—")}</td>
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
    // Player form submit
    dom.startExamForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = dom.playerNameInput.value.trim();
      if (!name) {
        dom.playerNameInput.classList.add("input-invalid");
        dom.playerNameError.textContent = "Please enter your name before starting the exam.";
        dom.playerNameInput.focus();
        return;
      }
      dom.playerNameInput.classList.remove("input-invalid");
      dom.playerNameError.textContent = "";
      startExam(name);
    });

    dom.playerNameInput.addEventListener("input", () => {
      if (dom.playerNameInput.value.trim()) {
        dom.playerNameInput.classList.remove("input-invalid");
        dom.playerNameError.textContent = "";
      }
    });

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
    dom.resultsHomeBtn.addEventListener("click", () => switchView("landing"));
    dom.resultsLeaderboardBtn.addEventListener("click", openLeaderboard);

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

    dom.clearLeaderboardBtn.addEventListener("click", () => {
      openConfirm(
        "Clear Leaderboard?",
        "This will permanently erase all saved player scores from the leaderboard database.",
        async () => {
          await clearAllLeaderboardEntries();
          state.latestRunId = null;
          await openLeaderboard();
        }
      );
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

    try {
      const savedName = localStorage.getItem(LAST_PLAYER_KEY);
      if (savedName && dom.playerNameInput) {
        dom.playerNameInput.value = savedName;
      }
    } catch (_) {
      // Ignore
    }

    initRevisionDrawers();
    bindEvents();
    switchView("landing");
  }

  init();
})();

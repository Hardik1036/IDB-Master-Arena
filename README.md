# IDB Mastery Arena

An interactive, static Multiple-Select Question (MSQ) exam simulator and 6-module quick-revision hub for **Introduction to Database Systems (IDB)** (*Prof. Nitin Awathare, Dept. of CSE, IIT Jodhpur — Lectures 1–13*).

---

## Live Deployment & Cloud Architecture

- **Live App (Cloudflare Workers + D1):** https://idb-mastery-arena.hardiknopany.workers.dev/
- **Database:** Cloudflare D1 (`idb-mastery-db`) storing real exam runs in the `leaderboard` SQL table (`score DESC, time_seconds ASC`).

---

## Project Structure

- `index.html` — Semantic layout for the landing hero, player entry card, 6-module quick-revision hub, active exam arena HUD, end-of-exam scorecard, and persistent leaderboard modal.
- `styles.css` — Soft-solid tactile UI design system (`#F5F6FA` canvas, `#FFFFFF` cards, `#4F46E5` royal indigo accents, `Plus Jakarta Sans` / `Inter` / `JetBrains Mono` typography, smooth CSS grid-row expandable drawers, and staggered explanation reveal animations).
- `ques_data.js` — Dedicated question bank exporting `window.QUES_DATA`.
- `app.js` — Game state machine, Fisher-Yates random 25-question sampler, strict all-or-nothing MSQ grading engine, live `MM:SS` timer, animated option-by-option breakdown renderer, weak-module diagnostic analyzer, and Cloudflare D1 leaderboard integration (with `localStorage` fallback for offline `file://` usage).
- `src/worker.js` — Cloudflare Worker serving `/api/leaderboard` (`GET`, `POST`) backed by D1 and serving static assets.
- `migrations/0001_create_leaderboard.sql` — SQL schema creating the `leaderboard` table and ranking index.
- `wrangler.jsonc` & `.assetsignore` — Cloudflare Workers + Static Assets + D1 binding configuration.
- `README.md` — Course syllabus overview, scoring rules, and deployment guide.

---

## Syllabus Coverage (Lectures 1–13)

1. **Module 1 (Lectures 1–2): Database Architecture & Relational Model**
   - Flat-file drawbacks, ANSI-SPARC 3-level abstraction, Physical vs. Logical Data Independence, Schema vs. Instance, Query Processor vs. Storage Manager, Super/Candidate/Primary/Foreign Keys, Referential Integrity, and 1NF atomicity.
2. **Module 2 (Lectures 2–3): Relational Algebra & SQL Semantics**
   - Operators (`σ`, `Π`, `×`, `⋈`, `∪`, `∩`, `−`, `ρ`, `γ`), logical SQL execution order (`FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY`), `GROUP BY` invariant, three-valued `NULL` logic, `UNION` / `INTERSECT` / `EXCEPT`, and Virtual vs. Materialized Views.
3. **Module 3 (Lectures 4–5): Indexing Architectures — B+ Trees & Hashing**
   - Clustered vs. Non-Clustered indexes, Dense vs. Sparse rule for Secondary Indexes, Double Update write cost, B+ Tree order `V`/`n` bounds, splits/borrows/merges, and Static vs. Extendable Hashing (`2^i`, `2^(i − i_B)`, doubling when `i_B = i`, duplicate-key overflow).
4. **Module 4 (Lectures 6–8): Transactions, Serializability, 2PL & Deadlocks**
   - Transaction lifecycle, ACID guarantees, Dirty Read / Lost Update / Inconsistent Analysis, Conflict Serializability & Precedence Graphs, View Serializability & Blind Writes, Recoverable / Cascadeless / Strict schedules, Basic vs. Strict 2PL & Lock Points, Wait-Die vs. Wound-Wait, and Wait-For Graphs.
5. **Module 5 (Lectures 9–12): Deadlock-Free Protocols, Crash Recovery & ER Modeling**
   - Timestamp Ordering (`R-timestamp` / `W-timestamp`), Thomas Write Rule, 3-Phase Validation (Optimistic) protocol, Write-Ahead Logging (`<Tᵢ, X, V₁, V₂>`), Checkpoints (`<checkpoint L>`), Two-Phase Crash Recovery (Forward Redo `V₂` + Backward Undo `V₁` + CLRs), and ER-to-Relational schema mapping.
6. **Module 6 (Lectures 11 & 13): Distributed Databases & Two-Phase Commit (2PC)**
   - Homogeneous vs. Heterogeneous DDBMS, Horizontal (`σ` / `∪`) vs. Vertical (`Π` / PK / `⋈`) fragmentation, Fragmentation / Replication / Location Transparency, 2PC Phase 1 Prepare & Phase 2 Decision, `<ready T, L>` in-doubt state, and the 2PC Blocking Problem.

---

## Scoring & Gameplay Rules

- **Sample Size:** Each session randomly draws **25 MSQs** via Fisher-Yates shuffle from `window.QUES_DATA`.
- **All-or-Nothing MSQ Grading:**
  - **+2 Marks** if and only if **all** correct options and **zero** incorrect options are selected.
  - **0 Marks** for partial matches, incorrect selections, or skipped questions.
  - **Maximum Score:** **50 Marks**.
- **Skip Policy:** Skipping immediately grades the question as `0 Marks (Skipped)`, reveals the correct options, and renders the full option-by-option analytical breakdown.
- **Leaderboard Ranking:** Stored in the Cloudflare D1 `leaderboard` table (with `localStorage` fallback offline), sorted by **highest accuracy (%) & score descending**, then **fastest completion time ascending**.

---

## Local Preview & GitHub Pages Deployment

### Run Locally
Because this is a pure static web app with zero build dependencies, open `index.html` directly in any modern browser or serve the folder locally:

```bash
python -m http.server 8080
```

Then visit `https://idb-mastery-arena.hardiknopany.workers.dev/`.

### Deploy to GitHub Pages
1. Push the repository to GitHub (`main` or `master` branch).
2. In your GitHub repository, open **Settings → Pages**.
3. Under **Build and deployment → Source**, select **Deploy from a branch**.
4. Choose your default branch (`main` / `master`) and `/ (root)` folder, then click **Save**.
5. Your live **IDB Mastery Arena** site will be published at `https://<username>.github.io/<repo-name>/`.

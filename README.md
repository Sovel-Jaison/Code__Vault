# Code Vault

Code Vault is a playable cyber-security puzzle game for Design and Analysis of Algorithms. Infiltrate a rogue AI network, route security-token energy into vaults, and unlock seven progressive zones by solving **Sum of Subsets** challenges. Backtracking is the real computational engine behind every vault.

## Run

```bash
npm install
npm run dev
```

On Windows PowerShell, if `npm` is blocked by the execution policy, use:

```powershell
npm.cmd run dev
```

Or double-click `run-code-vault.cmd` in the project folder.

Run correctness tests with `npm test` and create a production bundle with `npm run build`.

## What it includes

- Seven progressive vault zones with animated charging, overload, breach states, XP, score, credits, achievements, timers, and persisted progress
- Interactive token energy linking, clear access-denied feedback, and teaching-focused Scanner hints
- In-game **Deploy Backtracking** mode with live trace events, Vault AI narration, state-space activity, step/play/pause/reset, speed control, and matching pseudocode
- Backtracking implementation with feasibility pruning and event traces
- Step-playback visualization with live pseudocode highlighting
- Dataset builder, solution explorer, exhaustive-search comparison
- Measured benchmark table and node-growth visualization
- Complexity, concepts, presentation-ready theory, and references

## Architecture

- `src/algorithms/sumOfSubsets.js` contains UI-independent validation, backtracking, exhaustive baseline, trace production, and benchmark generation.
- `src/main.jsx` composes the interactive screens.
- `test/algorithm.test.js` verifies fundamental behavior and baseline agreement.

## Methodology and constraints

The backtracking solver supports 1–25 **positive integer** candidates and a non-negative integer target. It prunes branches whose partial sum exceeds the target or whose remaining candidates cannot reach it. Timing is measured with `performance.now()` during actual browser runs; tiny timings should be interpreted together with deterministic node and pruning counts. Worst-case time remains exponential, while recursion uses O(n) auxiliary space; storing all results consumes output space.

## Screenshots

Add screenshots here after running the app locally.

# Lingua — English to Spanish

A blue-themed React + Vite Spanish-learning prototype, built from the original Lingua project files supplied by the user. The original `App.jsx` and `App.css` are retained unchanged in `reference-original/` for comparison or recovery.

## Run on macOS

### 1. Install a compatible Node.js version

Use **Node.js 22 LTS** (recommended) or Node.js 24 LTS. The original environment used Node 23, which can trigger engine-version warnings with some tooling packages.

Check your version:

```bash
node -v
npm -v
```

### 2. Open the project

Unzip the project, open the `lingua-updated` folder in VS Code, then open **Terminal → New Terminal**.

### 3. Install dependencies and start the website

```bash
npm install
npm run dev
```

Open the local URL Vite prints, usually `http://localhost:5173`.

To create a production build:

```bash
npm run build
```

## What's included

- English → Spanish learning interface with a blue visual theme.
- Five CEFR-inspired stages (A1, A2, B1, B2, C1), each containing 50 topic levels (250 level slots total).
- Multiple-choice, translation, word-tile, and listening-style exercises.
- Spanish pronunciation using browser speech synthesis where available.
- XP, gems, hearts, streak, daily XP goal, level completion and sequential unlocking.
- Saved vocabulary, mistake review, practice hub, profile, and light/dark theme.
- Responsive layout and browser-local progress storage.

## Important prototype limitations

The 250-level learning path is a **course structure**, not 250 fully authored lessons. The current starter vocabulary is a small bank reused to populate the level exercises; it is not a complete 4,500–5,000 unique-word course. Some advanced topics are currently pathway placeholders and need original lessons, examples, grammar explanations, and audio before they can be considered complete.

Progress is stored in this browser on this device. There is no user authentication, cloud backup/sync, live multiplayer leaderboard, payment system, teacher dashboard, or production backend. Pronunciation depends on the Spanish voices installed in the browser/device. This is a prototype and not a 1:1 copy of Duolingo's proprietary app or content.

## Project structure

- `src/App.jsx` — app screens, lesson logic, course data, and progress.
- `src/App.css` — app layout and component styling.
- `src/index.css` — global styles and typography.
- `src/main.jsx` — React entry point.
- `reference-original/` — original user-provided `App.jsx` and `App.css` preserved unchanged.

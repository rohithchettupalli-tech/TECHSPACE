# Techspace — Interactive Developer Learning Platform

> **Learn. Build. Shape Your Future.**

Techspace is a modern, responsive EdTech learning platform built for GitHub Pages with an optional Node.js AI Tutor backend.

## Features

- **Redesigned Homepage (`index.html`)**: Clean hero, 15 technology domains, popular career paths, featured courses, latest projects, and real-data-only student progress strip.
- **Technology Explorer (`technologies.html`)**: Search, category filter across 15 domains, difficulty filter (`Beginner` / `Intermediate` / `Advanced`), alphabetical sorting, and local bookmarking across 90 technologies.
- **Progressive Course Learning System (`course.html`)**:
  - Opens showing Course Intro + Main Topic Headings only.
  - Clicking a topic expands only its subheadings; clicking a subheading opens a full structured lesson with code examples, expected output, line-by-line explanations, common errors, best practices, recap, and practice exercises.
  - `Back to Topics`, `Back to Courses`, `Previous Lesson`, `Next Lesson`, manual completion persistence (`localStorage`), topic practical tasks, quizzes, and Beginner/Intermediate/Advanced capstone projects.
- **Student Dashboard (`dashboard.html`)**: 100% real `localStorage` data—enrolled courses, completion %, completed lessons, calendar-based learning streak, saved courses, recent lessons, and milestone badges.
- **Coding Playground (`playground.html`)**: Live HTML/CSS/JS sandboxed preview + console, isolated JS Web Worker, Python 3 WebAssembly (Pyodide), local project saving, and `.html` export.
- **AI Learning Assistant (`ai-assistant.html` + `server/`)**: Hint-first tutor, line-by-line code explainer, error debugger, and quiz generator powered by an optional Express proxy (`server/server.js`) so API keys stay off the frontend, plus an honest Offline Study Helper on static hosting.
- **Project Library (`projects.html`) & 9 Career Roadmaps (`roadmaps.html`)**.

## Local Testing

Serve the root directory with any static server:
```bash
python -m http.server 8080
```
Then visit `http://localhost:8080`.

For live AI Tutor responses, see [`server/README.md`](server/README.md).
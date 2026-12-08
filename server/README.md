# Techspace Backend Architecture Guide

GitHub Pages (`https://rohithchettupalli-tech.github.io/tech-space/`) is a **static file host**. Static websites cannot safely store secret AI API keys or run real multi-user database authentication in browser JavaScript.

## Included Capabilities & Honest Architecture

1. **Static GitHub Pages Mode (Works Out of the Box)**
   - **Courses, Explorer, Roadmaps, Project Library**: 100% client-side with modular course bundles in `data/courses/`.
   - **Student Dashboard & Progress**: Stored locally and honestly in browser `localStorage` with JSON export/reset.
   - **Coding Playground**: Runs HTML/CSS/JS in a sandboxed `iframe`, JavaScript in an isolated Web Worker, and Python 3 in a client-side Pyodide WebAssembly sandbox—zero server execution risk.
   - **AI Learning Assistant**: Automatically detects if the backend is running; if not, uses the built-in Offline Curriculum Study Helper without pretending to call a live LLM.

2. **Optional Live AI Backend (`server/server.js`)**
   - Keeps `GEMINI_API_KEY` strictly on the server inside `.env`.
   - Applies CORS origin allowlisting, 32KB JSON body limits, and 20 req/min rate limiting.
   - Run locally:
     ```bash
     cd server
     cp .env.example .env   # add your GEMINI_API_KEY
     npm install
     npm start
     ```
   - To deploy publicly alongside GitHub Pages, host `server/` on Render, Railway, or Fly.io, set `ALLOWED_ORIGINS=https://rohithchettupalli-tech.github.io`, and enter the deployed `/api/ai` URL in the AI Tutor page's configuration panel.

3. **Upgrading to Multi-Device User Accounts (Recommended Path)**
   - Add PostgreSQL or SQLite + `bcrypt` password hashing + HTTP-only signed session cookies/JWT on this Express server. Never validate passwords or store user tables in frontend JavaScript.

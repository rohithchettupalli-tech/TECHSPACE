/* =========================================================
   TECHSPACE AI LEARNING ASSISTANT
   - Never embeds API keys in frontend JS
   - Calls configurable secure backend proxy (/api/ai)
   - Transparently falls back to Built-in Curriculum Study Helper
     when running statically on GitHub Pages without backend
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
    const { escapeHtml, showToast } = window.Techspace;
    const ENDPOINT_KEY = "techspace_ai_endpoint";

    const modeEl = document.getElementById("aiMode");
    const topicEl = document.getElementById("aiTopic");
    const promptEl = document.getElementById("aiPrompt");
    const hintEl = document.getElementById("hintOnlyCheck");
    const urlEl = document.getElementById("backendUrlInput");
    const statusBadge = document.getElementById("backendStatusBadge");
    const responseArea = document.getElementById("aiResponseArea");
    const askBtn = document.getElementById("askAiBtn");

    const savedUrl = localStorage.getItem(ENDPOINT_KEY);
    if (savedUrl) urlEl.value = savedUrl;

    let backendOnline = false;

    async function checkBackend() {
        const endpoint = urlEl.value.trim();
        localStorage.setItem(ENDPOINT_KEY, endpoint);
        const healthUrl = endpoint.replace(/\/api\/ai\/?$/, "/api/health");
        try {
            const ctrl = new AbortController();
            const t = setTimeout(() => ctrl.abort(), 1800);
            const res = await fetch(healthUrl, { signal: ctrl.signal });
            clearTimeout(t);
            if (res.ok) {
                backendOnline = true;
                statusBadge.className = "badge badge-beginner";
                statusBadge.textContent = "Live AI Backend Connected";
                return true;
            }
        } catch (_) {
            // Backend not running locally; fall back cleanly
        }
        backendOnline = false;
        statusBadge.className = "badge badge-neutral";
        statusBadge.textContent = "Offline Study Helper (Static)";
        return false;
    }

    function offlineStudyHelper(mode, topic, input, hintFirst) {
        const techs = window.TECHSPACE_TECHS || [];
        const matchedTech = techs.find(t =>
            t.name.toLowerCase() === topic.toLowerCase() ||
            topic.toLowerCase().includes(t.name.toLowerCase())
        );

        const header = `[Offline Built-in Study Helper — Start server/server.js for live LLM tutoring]\n\n`;

        if (mode === "lineByLine" && input.trim()) {
            const lines = input.split(/\r?\n/).filter(l => l.trim().length > 0);
            const analysis = lines.map((line, idx) => {
                const t = line.trim();
                let note = "Executes statement or expression.";
                if (t.startsWith("#") || t.startsWith("//")) note = "Comment for human readers (ignored at runtime).";
                else if (/^(import |from |#include|using )/.test(t)) note = "Imports external modules, headers, or libraries.";
                else if (/^(def |function |async function |fn |func )/.test(t)) note = "Defines a reusable function/procedure.";
                else if (/^(class |struct |interface |type )/.test(t)) note = "Declares a custom data model or class.";
                else if (/^(if |elif |else|switch |match )/.test(t)) note = "Conditional branch controlling execution flow.";
                else if (/^(for |while )/.test(t)) note = "Loop repeating block across items or while condition holds.";
                else if (/return\b/.test(t)) note = "Exits the function and sends back a value to the caller.";
                else if (/print\(|console\.log\(|printf\(/.test(t)) note = "Outputs value(s) to stdout / console for inspection.";
                else if (/=/.test(t) && !/==|===|!=/.test(t)) note = "Assigns or updates a variable binding.";
                return `Line ${idx + 1}: ${t}\n   -> ${note}`;
            }).join("\n");
            return header + `Line-by-Line Structural Breakdown (${topic}):\n\n${analysis}\n\nNext Hint: Trace variable values on paper from Line 1 down to verify your mental model.`;
        }

        if (mode === "error" && input.trim()) {
            const e = input;
            const hints = [];
            if (/SyntaxError|Unexpected token/i.test(e)) hints.push("Check for a missing parenthesis ), bracket ], quote, or colon ':' on the line ABOVE the reported line.");
            if (/IndentationError/i.test(e)) hints.push("Ensure consistent 4-space indentation with no mixed tabs and spaces.");
            if (/NameError|is not defined|Cannot find name/i.test(e)) hints.push("The variable or function name is misspelled or referenced before it was declared/imported.");
            if (/TypeError/i.test(e)) hints.push("You likely passed null/undefined or mixed incompatible types (e.g., adding a string and a number, or calling something that isn't a function).");
            if (/KeyError|IndexError|out of range/i.test(e)) hints.push("Your index or dictionary key doesn't exist. Use .get(key, default) or check len(items) first.");
            if (/CORS|Access-Control-Allow-Origin/i.test(e)) hints.push("Enable CORS headers on your backend server for your frontend's exact origin.");
            if (!hints.length) hints.push("Read the traceback from the bottom line upward: the final line names the exception, and the lines above show the exact file and line number.");
            return header + `Error Diagnosis Hints:\n- ` + hints.join("\n- ") + (hintFirst ? `\n\nHint-First Prompt: Inspect the variables on the failing line with print() or console.log() before changing code.` : "");
        }

        if (mode === "quiz" || mode === "practice") {
            const techName = matchedTech ? matchedTech.name : topic;
            return header +
                `Practice & Check Questions for ${techName}:\n\n` +
                `1) Conceptual: In your own words, what problem does ${techName} solve and when would you pick it?\n` +
                `2) Hands-On Task: Write a small 10-line ${techName} snippet demonstrating input validation and clean error handling.\n` +
                `3) Quick Check: What happens if unexpected null/empty data enters your ${techName} code?\n\n` +
                `Tip: Open the dedicated ${techName} course (${matchedTech ? `course.html?id=${matchedTech.id}` : "technologies.html"}) for full worked examples and topic quizzes!`;
        }

        // Concept / Hint mode
        const desc = matchedTech ? matchedTech.desc : `Core engineering concepts in ${topic}.`;
        return header +
            `Topic: ${topic}\nOverview: ${desc}\n\n` +
            `Step-by-Step Study Hints:\n` +
            `1. Identify the exact inputs and expected output of the problem first.\n` +
            `2. Break the task into small helper functions instead of one big block.\n` +
            `3. Test a tiny 3-line example in the Techspace Playground before scaling up.\n\n` +
            (matchedTech ? `Recommended Course: Open "course.html?id=${matchedTech.id}" for full lessons, code examples, common errors, and projects.` : "");
    }

    async function handleAsk() {
        const mode = modeEl.value;
        const topic = topicEl.value.trim() || "Programming";
        const prompt = promptEl.value.trim();
        const hintFirst = hintEl.checked;

        if (!prompt && (mode === "lineByLine" || mode === "error")) {
            showToast("Please paste a code snippet or error message first.");
            promptEl.focus();
            return;
        }

        askBtn.disabled = true;
        askBtn.textContent = "Thinking...";
        responseArea.textContent = "Analyzing your request...";

        if (backendOnline) {
            try {
                const res = await fetch(urlEl.value.trim(), {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ mode, topic, prompt: prompt || `Help me learn ${topic}`, hintFirst })
                });
                const data = await res.json();
                if (!res.ok) throw new Error(data.error || "Backend returned HTTP " + res.status);
                responseArea.textContent = data.reply || "No response received.";
                askBtn.disabled = false;
                askBtn.textContent = "Ask Assistant →";
                return;
            } catch (err) {
                showToast("Backend call failed; using offline helper.");
                responseArea.textContent = `[Backend unreachable: ${err.message}]\n\n` + offlineStudyHelper(mode, topic, prompt, hintFirst);
                askBtn.disabled = false;
                askBtn.textContent = "Ask Assistant →";
                return;
            }
        }

        responseArea.textContent = offlineStudyHelper(mode, topic, prompt, hintFirst);
        askBtn.disabled = false;
        askBtn.textContent = "Ask Assistant →";
    }

    askBtn.addEventListener("click", handleAsk);
    document.getElementById("testBackendBtn").addEventListener("click", async () => {
        const ok = await checkBackend();
        showToast(ok ? "Connected to live AI backend!" : "Backend offline — using built-in study helper.");
    });
    document.getElementById("copyAiRespBtn").addEventListener("click", () => {
        if (navigator.clipboard) {
            navigator.clipboard.writeText(responseArea.textContent);
            showToast("Copied assistant response.");
        }
    });

    checkBackend();
});

/* =========================================================
   TECHSPACE INTERACTIVE CODING PLAYGROUND
   - HTML/CSS/JS sandboxed iframe + postMessage console
   - Isolated JS Web Worker with 3s infinite-loop guard
   - Python 3 WebAssembly sandbox via lazy-loaded Pyodide
   - Local project persistence in Techspace.Store
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
    const { Store, escapeHtml, showToast } = window.Techspace;

    const TEMPLATES = {
        starter: {
            html: `<div class="card">\n  <span class="pill">Techspace</span>\n  <h1>Hello, Builder!</h1>\n  <p>Edit HTML, CSS, or JavaScript and watch it update live.</p>\n  <button id="btn">Click Count: 0</button>\n</div>`,
            css: `body {\n  font-family: system-ui, sans-serif;\n  background: #f1f5f9;\n  display: grid;\n  place-items: center;\n  min-height: 90vh;\n  margin: 0;\n}\n.card {\n  background: #ffffff;\n  padding: 28px;\n  border-radius: 16px;\n  box-shadow: 0 10px 25px rgba(15,23,42,0.08);\n  max-width: 360px;\n}\n.pill {\n  background: #e0f2fe; color: #0369a1;\n  padding: 4px 10px; border-radius: 999px; font-size: 12px; font-weight: 700;\n}\nbutton {\n  background: #0284c7; color: #fff; border: 0;\n  padding: 10px 16px; border-radius: 8px; font-weight: 700; cursor: pointer;\n}`,
            js: `let count = 0;\nconst btn = document.getElementById('btn');\nbtn.addEventListener('click', () => {\n  count++;\n  btn.textContent = 'Click Count: ' + count;\n  console.log('Clicked:', count);\n});`
        },
        portfolio: {
            html: `<header class="top">\n  <h2>Asha Rao</h2>\n  <nav><a href="#work">Projects</a></nav>\n</header>\n<main id="work" class="grid">\n  <article class="box"><h3>Weather App</h3><p>Async Fetch + TypeScript</p></article>\n  <article class="box"><h3>Task API</h3><p>FastAPI + SQLite</p></article>\n</main>`,
            css: `body{font-family:system-ui,sans-serif;margin:0;padding:24px;background:#0f172a;color:#f8fafc}\n.top{display:flex;justify-content:space-between;align-items:center;margin-bottom:24px}\n.top a{color:#38bdf8;text-decoration:none;font-weight:700}\n.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:16px}\n.box{background:#1e293b;padding:18px;border-radius:12px;border:1px solid #334155}`,
            js: `console.log('Portfolio preview ready!');`
        },
        kanban: {
            html: `<div class="wrap">\n  <h2>Study Sprint</h2>\n  <input id="taskIn" placeholder="Add a study task..." />\n  <button id="addBtn">Add</button>\n  <ul id="list"></ul>\n</div>`,
            css: `body{font-family:system-ui,sans-serif;padding:24px;background:#f8fafc}\n.wrap{max-width:380px;margin:auto;background:#fff;padding:20px;border-radius:12px;border:1px solid #e2e8f0}\ninput{padding:8px;width:65%;border:1px solid #cbd5e1;border-radius:6px}\nbutton{padding:8px 14px;background:#0284c7;color:#fff;border:0;border-radius:6px;cursor:pointer}\nli{margin:8px 0;cursor:pointer}`,
            js: `const list = document.getElementById('list');\ndocument.getElementById('addBtn').onclick = () => {\n  const v = document.getElementById('taskIn').value.trim();\n  if (!v) return;\n  const li = document.createElement('li');\n  li.textContent = v;\n  li.onclick = () => li.style.textDecoration = 'line-through';\n  list.appendChild(li);\n  document.getElementById('taskIn').value = '';\n};`
        }
    };

    const SINGLE_DEFAULTS = {
        js: `// Runs safely inside an isolated Web Worker\nconst nums = [1, 2, 3, 4, 5];\nconst squares = nums.map(n => n * n);\nconsole.log('Squares:', squares);\nconsole.log('Sum:', squares.reduce((a, b) => a + b, 0));`,
        py: `# Runs real Python 3 inside a Pyodide WebAssembly browser sandbox\ndef fib(n):\n    a, b = 0, 1\n    out = []\n    for _ in range(n):\n        out.append(a)\n        a, b = b, a + b\n    return out\n\nprint("Fibonacci(8):", fib(8))`
    };

    const editor = document.getElementById("codeEditor");
    const previewFrame = document.getElementById("previewFrame");
    const consoleOutput = document.getElementById("consoleOutput");
    const autoRunToggle = document.getElementById("autoRunToggle");
    const templateSelect = document.getElementById("templateSelect");
    const webTabButtons = document.getElementById("webTabButtons");
    const singleLangLabel = document.getElementById("singleLangLabel");
    const outputPaneTitle = document.getElementById("outputPaneTitle");

    let mode = "web"; // 'web' | 'js' | 'py'
    let activeWebTab = "html"; // 'html' | 'css' | 'js'
    let buffers = {
        html: TEMPLATES.starter.html,
        css: TEMPLATES.starter.css,
        js: TEMPLATES.starter.js,
        singleJs: SINGLE_DEFAULTS.js,
        singlePy: SINGLE_DEFAULTS.py
    };

    let worker = null;
    let workerTimer = null;
    let pyodideInstance = null;
    let pyodideLoading = false;

    function syncBufferFromEditor() {
        if (mode === "web") buffers[activeWebTab] = editor.value;
        else if (mode === "js") buffers.singleJs = editor.value;
        else buffers.singlePy = editor.value;
    }

    function loadEditorFromBuffer() {
        if (mode === "web") editor.value = buffers[activeWebTab];
        else if (mode === "js") editor.value = buffers.singleJs;
        else editor.value = buffers.singlePy;
    }

    function appendLog(msg) {
        if (consoleOutput.textContent === "Console output ready.") consoleOutput.textContent = "";
        consoleOutput.textContent += msg + "\n";
        consoleOutput.scrollTop = consoleOutput.scrollHeight;
    }

    window.addEventListener("message", e => {
        if (e.data && e.data.__techspaceConsole) {
            appendLog(e.data.text);
        }
    });

    function runWebPreview() {
        syncBufferFromEditor();
        consoleOutput.textContent = "";
        const consoleBridge = `<script>
            (function(){
                const send = (t) => parent.postMessage({ __techspaceConsole: true, text: t }, '*');
                ['log','warn','error'].forEach(fn => {
                    const orig = console[fn];
                    console[fn] = (...args) => {
                        send(args.map(a => typeof a === 'object' ? JSON.stringify(a) : String(a)).join(' '));
                        orig.apply(console, args);
                    };
                });
                window.onerror = (msg, src, line) => send('Error (line ' + line + '): ' + msg);
            })();
        <\/script>`;
        const safeJs = buffers.js.replace(/<\/script>/gi, "<\\/script>");
        previewFrame.srcdoc = `<!DOCTYPE html><html><head><meta charset="utf-8"><style>${buffers.css}</style>${consoleBridge}</head><body>${buffers.html}<script>${safeJs}<\/script></body></html>`;
    }

    function runJsWorker() {
        syncBufferFromEditor();
        consoleOutput.textContent = "";
        if (worker) { worker.terminate(); clearTimeout(workerTimer); }
        const wCode = `
            const send = (...a) => postMessage(a.map(v => typeof v === 'object' && v !== null ? JSON.stringify(v) : String(v)).join(' '));
            const console = { log: send, info: send, warn: send, error: (...a) => send('ERROR:', ...a) };
            onmessage = (e) => {
                try { new Function('console', e.data)(console); }
                catch (err) { send('Runtime Error:', err.message); }
            };
        `;
        worker = new Worker(URL.createObjectURL(new Blob([wCode], { type: "text/javascript" })));
        worker.onmessage = e => appendLog(e.data);
        worker.onerror = e => appendLog("Syntax/Worker Error: " + e.message);
        worker.postMessage(buffers.singleJs);
        workerTimer = setTimeout(() => {
            if (worker) { worker.terminate(); worker = null; appendLog("[Stopped after 3s timeout — check for infinite loops]"); }
        }, 3000);
    }

    async function runPythonSandbox() {
        syncBufferFromEditor();
        consoleOutput.textContent = "";
        if (!pyodideInstance) {
            if (pyodideLoading) return;
            pyodideLoading = true;
            appendLog("Loading Python 3 WebAssembly runtime (Pyodide)...");
            try {
                if (!window.loadPyodide) {
                    await new Promise((res, rej) => {
                        const s = document.createElement("script");
                        s.src = "https://cdn.jsdelivr.net/pyodide/v0.27.2/full/pyodide.js";
                        s.onload = res;
                        s.onerror = () => rej(new Error("Could not load Pyodide CDN (check internet connection)."));
                        document.head.appendChild(s);
                    });
                }
                pyodideInstance = await window.loadPyodide();
                consoleOutput.textContent = "";
            } catch (err) {
                pyodideLoading = false;
                appendLog("Pyodide unavailable offline: " + err.message);
                return;
            }
            pyodideLoading = false;
        }
        try {
            pyodideInstance.setStdout({ batched: msg => appendLog(msg) });
            pyodideInstance.setStderr({ batched: msg => appendLog("ERR: " + msg) });
            await pyodideInstance.runPythonAsync(buffers.singlePy);
            if (!consoleOutput.textContent.trim()) appendLog("(Execution finished with no printed output)");
        } catch (err) {
            appendLog("Python Error:\n" + err.message);
        }
    }

    function runActiveMode() {
        if (mode === "web") runWebPreview();
        else if (mode === "js") runJsWorker();
        else runPythonSandbox();
    }

    function setMode(nextMode) {
        syncBufferFromEditor();
        mode = nextMode;
        document.getElementById("modeWebBtn").classList.toggle("active", mode === "web");
        document.getElementById("modeJsBtn").classList.toggle("active", mode === "js");
        document.getElementById("modePyBtn").classList.toggle("active", mode === "py");

        webTabButtons.style.display = mode === "web" ? "flex" : "none";
        singleLangLabel.style.display = mode === "web" ? "none" : "inline-flex";
        singleLangLabel.textContent = mode === "js" ? "JavaScript (Web Worker)" : "Python 3 (WebAssembly)";
        templateSelect.style.display = mode === "web" ? "inline-block" : "none";
        previewFrame.style.display = mode === "web" ? "block" : "none";
        outputPaneTitle.textContent = mode === "web" ? "Live Preview & Console" : "Execution Console";

        loadEditorFromBuffer();
        if (mode === "web") runWebPreview();
        else consoleOutput.textContent = "Press Run to execute code safely in sandbox.";
    }

    webTabButtons.querySelectorAll("[data-lang-tab]").forEach(btn => {
        btn.addEventListener("click", () => {
            syncBufferFromEditor();
            activeWebTab = btn.dataset.langTab;
            webTabButtons.querySelectorAll("[data-lang-tab]").forEach(b => b.classList.toggle("active", b === btn));
            loadEditorFromBuffer();
        });
    });

    document.getElementById("modeWebBtn").onclick = () => setMode("web");
    document.getElementById("modeJsBtn").onclick = () => setMode("js");
    document.getElementById("modePyBtn").onclick = () => setMode("py");

    let debounceTimer = null;
    editor.addEventListener("input", () => {
        syncBufferFromEditor();
        if (mode === "web" && autoRunToggle.checked) {
            clearTimeout(debounceTimer);
            debounceTimer = setTimeout(runWebPreview, 350);
        }
    });

    templateSelect.addEventListener("change", () => {
        const tpl = TEMPLATES[templateSelect.value] || TEMPLATES.starter;
        buffers.html = tpl.html;
        buffers.css = tpl.css;
        buffers.js = tpl.js;
        loadEditorFromBuffer();
        runWebPreview();
    });

    document.getElementById("runCodeBtn").onclick = runActiveMode;
    document.getElementById("clearConsoleBtn").onclick = () => { consoleOutput.textContent = ""; };

    document.getElementById("copyCodeBtn").onclick = () => {
        if (navigator.clipboard) {
            navigator.clipboard.writeText(editor.value);
            showToast("Copied current editor code.");
        }
    };

    document.getElementById("resetCodeBtn").onclick = () => {
        if (mode === "web") {
            const tpl = TEMPLATES[templateSelect.value] || TEMPLATES.starter;
            buffers.html = tpl.html; buffers.css = tpl.css; buffers.js = tpl.js;
        } else if (mode === "js") {
            buffers.singleJs = SINGLE_DEFAULTS.js;
        } else {
            buffers.singlePy = SINGLE_DEFAULTS.py;
        }
        loadEditorFromBuffer();
        runActiveMode();
        showToast("Code reset to starter.");
    };

    document.getElementById("saveProjBtn").onclick = () => {
        syncBufferFromEditor();
        const name = prompt("Name your saved playground project:", `My ${mode.toUpperCase()} Project`);
        if (!name || !name.trim()) return;
        Store.savePlaygroundProject({
            id: "pg-" + Date.now(),
            name: name.trim(),
            mode,
            html: buffers.html,
            css: buffers.css,
            js: mode === "js" ? buffers.singleJs : buffers.js,
            py: buffers.singlePy,
            updatedAt: new Date().toISOString()
        });
        showToast(`Saved "${name.trim()}" locally!`);
        renderSavedProjects();
    };

    document.getElementById("downloadHtmlBtn").onclick = () => {
        syncBufferFromEditor();
        const fullHtml = `<!DOCTYPE html>\n<html lang="en">\n<head>\n<meta charset="UTF-8">\n<title>Techspace Export</title>\n<style>\n${buffers.css}\n</style>\n</head>\n<body>\n${buffers.html}\n<script>\n${buffers.js}\n<\/script>\n</body>\n</html>`;
        const a = document.createElement("a");
        a.href = URL.createObjectURL(new Blob([fullHtml], { type: "text/html" }));
        a.download = "techspace-project.html";
        a.click();
    };

    function renderSavedProjects() {
        const list = Store.get().playgroundProjects || [];
        const host = document.getElementById("savedProjectsList");
        if (!list.length) {
            host.innerHTML = `<div class="empty-state" style="grid-column:1/-1; padding:28px;">No saved playground projects yet. Click <strong>Save Project</strong> above to save your work locally.</div>`;
            return;
        }
        host.innerHTML = list.map(p => `
            <article class="card">
                <div class="flex-between">
                    <span class="badge badge-primary">${escapeHtml((p.mode || "web").toUpperCase())}</span>
                    <button type="button" class="btn btn-ghost btn-sm del-pg-btn" data-id="${escapeHtml(p.id)}" style="color:var(--danger);">Delete</button>
                </div>
                <h3 class="card-title">${escapeHtml(p.name)}</h3>
                <span class="text-muted" style="font-size:0.8rem;">Saved ${new Date(p.updatedAt).toLocaleDateString()}</span>
                <div class="card-footer">
                    <button type="button" class="btn btn-secondary btn-sm load-pg-btn" data-id="${escapeHtml(p.id)}">Load in Editor &rarr;</button>
                </div>
            </article>
        `).join("");

        host.querySelectorAll(".load-pg-btn").forEach(btn => {
            btn.addEventListener("click", () => {
                const proj = Store.get().playgroundProjects.find(x => x.id === btn.dataset.id);
                if (!proj) return;
                buffers.html = proj.html || buffers.html;
                buffers.css = proj.css || buffers.css;
                if (proj.mode === "js") buffers.singleJs = proj.js || buffers.singleJs;
                else buffers.js = proj.js || buffers.js;
                buffers.singlePy = proj.py || buffers.singlePy;
                setMode(proj.mode || "web");
                showToast(`Loaded "${proj.name}"`);
            });
        });

        host.querySelectorAll(".del-pg-btn").forEach(btn => {
            btn.addEventListener("click", () => {
                Store.deletePlaygroundProject(btn.dataset.id);
                renderSavedProjects();
                showToast("Deleted saved project.");
            });
        });
    }

    // Handle URL query params (?mode=python or ?template=portfolio)
    const params = new URLSearchParams(location.search);
    const tplParam = params.get("template");
    const modeParam = params.get("mode");
    if (tplParam && TEMPLATES[tplParam]) {
        templateSelect.value = tplParam;
        buffers.html = TEMPLATES[tplParam].html;
        buffers.css = TEMPLATES[tplParam].css;
        buffers.js = TEMPLATES[tplParam].js;
    }
    if (modeParam === "python") setMode("py");
    else if (modeParam === "js") setMode("js");
    else setMode("web");

    renderSavedProjects();
});

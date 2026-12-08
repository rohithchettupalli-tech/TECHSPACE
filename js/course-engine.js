/* =========================================================
   TECHSPACE COURSE LEARNING ENGINE
   Implements progressive disclosure:
   1. Course intro + main topic headings ONLY on open
   2. Click heading -> expand ONLY that heading's subheadings
   3. Click subheading -> open dedicated lesson view
   4. Back to Topics (preserves open module), Back to Courses
   5. Previous / Next Lesson sequence navigation
   6. Manual Mark Complete persistence + Quizzes + Projects
   ========================================================= */

window.TECHSPACE_COURSES = window.TECHSPACE_COURSES || {};

(function () {
    const COURSE_BUNDLE_MAP = {
        python: "data/courses/python.js",
        javascript: "data/courses/javascript.js",
        // Web & Frontend
        html: "data/courses/web-frontend.js",
        css: "data/courses/web-frontend.js",
        typescript: "data/courses/web-frontend.js",
        react: "data/courses/web-frontend.js",
        nextjs: "data/courses/web-frontend.js",
        angular: "data/courses/web-frontend.js",
        vue: "data/courses/web-frontend.js",
        tailwind: "data/courses/web-frontend.js",
        bootstrap: "data/courses/web-frontend.js",
        // Backend & Full-Stack
        nodejs: "data/courses/backend-apis.js",
        express: "data/courses/backend-apis.js",
        django: "data/courses/backend-apis.js",
        flask: "data/courses/backend-apis.js",
        fastapi: "data/courses/backend-apis.js",
        graphql: "data/courses/backend-apis.js",
        "mern-fullstack": "data/courses/backend-apis.js",
        json: "data/courses/backend-apis.js",
        xml: "data/courses/backend-apis.js",
        php: "data/courses/backend-apis.js",
        ruby: "data/courses/backend-apis.js",
        elixir: "data/courses/backend-apis.js",
        // Systems & Languages
        java: "data/courses/systems-languages.js",
        c: "data/courses/systems-languages.js",
        cpp: "data/courses/systems-languages.js",
        csharp: "data/courses/systems-languages.js",
        go: "data/courses/systems-languages.js",
        rust: "data/courses/systems-languages.js",
        kotlin: "data/courses/systems-languages.js",
        swift: "data/courses/systems-languages.js",
        dart: "data/courses/systems-languages.js",
        assembly: "data/courses/systems-languages.js",
        perl: "data/courses/systems-languages.js",
        solidity: "data/courses/systems-languages.js",
        fortran: "data/courses/systems-languages.js",
        // Data Science, ML, AI, GenAI
        r: "data/courses/data-ml-ai.js",
        numpy: "data/courses/data-ml-ai.js",
        pandas: "data/courses/data-ml-ai.js",
        matplotlib: "data/courses/data-ml-ai.js",
        seaborn: "data/courses/data-ml-ai.js",
        scipy: "data/courses/data-ml-ai.js",
        plotly: "data/courses/data-ml-ai.js",
        jupyter: "data/courses/data-ml-ai.js",
        julia: "data/courses/data-ml-ai.js",
        scala: "data/courses/data-ml-ai.js",
        ai: "data/courses/data-ml-ai.js",
        "machine-learning": "data/courses/data-ml-ai.js",
        "deep-learning": "data/courses/data-ml-ai.js",
        "generative-ai": "data/courses/data-ml-ai.js",
        tensorflow: "data/courses/data-ml-ai.js",
        pytorch: "data/courses/data-ml-ai.js",
        "scikit-learn": "data/courses/data-ml-ai.js",
        "neural-networks": "data/courses/data-ml-ai.js",
        nlp: "data/courses/data-ml-ai.js",
        "computer-vision": "data/courses/data-ml-ai.js",
        // Databases
        sql: "data/courses/databases.js",
        mongodb: "data/courses/databases.js",
        postgresql: "data/courses/databases.js",
        // Cloud, DevOps & Cybersecurity
        bash: "data/courses/cloud-devops-sec.js",
        powershell: "data/courses/cloud-devops-sec.js",
        yara: "data/courses/cloud-devops-sec.js",
        sigma: "data/courses/cloud-devops-sec.js",
        kql: "data/courses/cloud-devops-sec.js",
        regex: "data/courses/cloud-devops-sec.js",
        "network-security": "data/courses/cloud-devops-sec.js",
        yaml: "data/courses/cloud-devops-sec.js",
        hcl: "data/courses/cloud-devops-sec.js",
        docker: "data/courses/cloud-devops-sec.js",
        kubernetes: "data/courses/cloud-devops-sec.js",
        "aws-cloud": "data/courses/cloud-devops-sec.js",
        "git-github": "data/courses/cloud-devops-sec.js",
        "linux-admin": "data/courses/cloud-devops-sec.js",
        // App, Game & Embedded Systems
        flutter: "data/courses/mobile-game-embedded.js",
        "react-native": "data/courses/mobile-game-embedded.js",
        "objective-c": "data/courses/mobile-game-embedded.js",
        lua: "data/courses/mobile-game-embedded.js",
        "unity-csharp": "data/courses/mobile-game-embedded.js",
        godot: "data/courses/mobile-game-embedded.js",
        "embedded-c": "data/courses/mobile-game-embedded.js",
        micropython: "data/courses/mobile-game-embedded.js",
        matlab: "data/courses/mobile-game-embedded.js",
        verilog: "data/courses/mobile-game-embedded.js",
        vhdl: "data/courses/mobile-game-embedded.js",
        systemverilog: "data/courses/mobile-game-embedded.js",
        "ladder-logic": "data/courses/mobile-game-embedded.js",
        "structured-text": "data/courses/mobile-game-embedded.js",
        labview: "data/courses/mobile-game-embedded.js",
        mqtt: "data/courses/mobile-game-embedded.js",
        tcl: "data/courses/mobile-game-embedded.js"
    };

    const loadedScripts = new Set();

    function loadScript(src) {
        if (loadedScripts.has(src)) return Promise.resolve();
        return new Promise((resolve, reject) => {
            const s = document.createElement("script");
            s.src = src;
            s.onload = () => {
                loadedScripts.add(src);
                resolve();
            };
            s.onerror = () => reject(new Error("Failed to load " + src));
            document.head.appendChild(s);
        });
    }

    document.addEventListener("DOMContentLoaded", async () => {
        const { Store, escapeHtml, showToast } = window.Techspace;
        const root = document.getElementById("courseRoot");
        const crumbEl = document.getElementById("crumbCourse");
        const params = new URLSearchParams(location.search);
        const courseId = (params.get("id") || "python").toLowerCase();
        const techMeta = (window.TECHSPACE_TECHS || []).find(t => t.id === courseId);
        const bundleSrc = COURSE_BUNDLE_MAP[courseId];

        if (!bundleSrc) {
            root.innerHTML = `
                <div class="empty-state">
                    <h2>Course not found</h2>
                    <p class="mt-1">We could not find a technology matching "${escapeHtml(courseId)}".</p>
                    <a href="technologies.html" class="btn btn-primary mt-2">Back to Courses</a>
                </div>
            `;
            return;
        }

        try {
            await loadScript(bundleSrc);
        } catch (err) {
            root.innerHTML = `
                <div class="empty-state">
                    <h2>Unable to load course data</h2>
                    <p class="mt-1">${escapeHtml(err.message)}</p>
                    <a href="technologies.html" class="btn btn-primary mt-2">Back to Courses</a>
                </div>
            `;
            return;
        }

        const course = window.TECHSPACE_COURSES[courseId];
        if (!course) {
            root.innerHTML = `
                <div class="empty-state">
                    <h2>Course curriculum unavailable</h2>
                    <p class="mt-1">No curriculum entry was registered for "${escapeHtml(courseId)}".</p>
                    <a href="technologies.html" class="btn btn-primary mt-2">Back to Courses</a>
                </div>
            `;
            return;
        }

        const courseTitle = course.title || (techMeta ? techMeta.name : courseId);
        document.title = `${courseTitle} Course — Techspace`;
        if (crumbEl) crumbEl.textContent = courseTitle;

        // Flatten lessons in exact sequential order
        const flatLessons = [];
        (course.modules || []).forEach((mod, modIdx) => {
            (mod.lessons || []).forEach((lesson, lessonIdx) => {
                flatLessons.push({
                    modIdx,
                    lessonIdx,
                    moduleTitle: mod.title,
                    key: `${modIdx}:${lesson.title}`,
                    lesson
                });
            });
        });

        Store.setCourseTotal(courseId, flatLessons.length);

        // UI state preserved while navigating back & forth
        const uiState = {
            view: "outline", // 'outline' | 'lesson' | 'quiz' | 'task' | 'project'
            expandedModules: new Set(), // starts EMPTY so only main headings show initially
            activeFlatIndex: 0,
            activeModuleIdx: 0,
            activeProjectIdx: 0,
            lastOutlineScrollY: 0
        };

        function copyText(text, btn) {
            if (navigator.clipboard && navigator.clipboard.writeText) {
                navigator.clipboard.writeText(text).then(() => {
                    const orig = btn.textContent;
                    btn.textContent = "Copied!";
                    setTimeout(() => { btn.textContent = orig; }, 1400);
                });
            }
        }

        function attachCopyButtons(container) {
            container.querySelectorAll("[data-copy-target]").forEach(btn => {
                btn.addEventListener("click", () => {
                    const pre = btn.closest(".code-card")?.querySelector("pre");
                    if (pre) copyText(pre.innerText, btn);
                });
            });
            // Also support legacy <pre> blocks in migrated HTML lessons
            container.querySelectorAll("pre").forEach(pre => {
                if (pre.closest(".code-card")) return;
                const wrap = document.createElement("div");
                wrap.className = "code-card";
                const bar = document.createElement("div");
                bar.className = "code-card-header";
                bar.innerHTML = `<span>${escapeHtml(courseTitle)} Example</span><div class="code-card-actions"><button type="button" class="code-btn">Copy</button></div>`;
                pre.parentNode.insertBefore(wrap, pre);
                wrap.appendChild(bar);
                wrap.appendChild(pre);
                bar.querySelector(".code-btn").addEventListener("click", function () {
                    copyText(pre.innerText, this);
                });
            });
        }

        function renderOutline() {
            uiState.view = "outline";
            const prog = Store.getCourseProgress(courseId, flatLessons.length);
            const isSaved = Store.isCourseSaved(courseId);
            const diff = course.difficulty || (techMeta ? techMeta.difficulty : "Beginner");
            const category = course.category || (techMeta ? techMeta.category : "Technology");

            const modulesHtml = (course.modules || []).map((mod, modIdx) => {
                const isExpanded = uiState.expandedModules.has(modIdx);
                const modLessons = mod.lessons || [];
                const modDoneCount = modLessons.filter(l => Store.isLessonComplete(courseId, `${modIdx}:${l.title}`)).length;

                const subtopicsHtml = modLessons.map((l, lIdx) => {
                    const done = Store.isLessonComplete(courseId, `${modIdx}:${l.title}`);
                    const flatIdx = flatLessons.findIndex(x => x.modIdx === modIdx && x.lessonIdx === lIdx);
                    return `
                        <button type="button" class="subtopic-btn ${done ? "completed" : ""}" data-flat-index="${flatIdx}">
                            <span class="subtopic-name">${lIdx + 1}. ${escapeHtml(l.title)}</span>
                            <span class="subtopic-status">
                                ${done ? `<span style="color:var(--success);">&#10003; Completed</span>` : `<span style="color:var(--primary);">Read Lesson &rarr;</span>`}
                            </span>
                        </button>
                    `;
                }).join("");

                const extrasHtml = `
                    <div class="module-extras">
                        ${mod.practicalTask ? `<button type="button" class="btn btn-secondary btn-sm open-task-btn" data-mod-idx="${modIdx}">&#128295; Topic Practical Task</button>` : ""}
                        ${mod.quiz && mod.quiz.length ? `<button type="button" class="btn btn-primary btn-sm open-quiz-btn" data-mod-idx="${modIdx}">&#10067; Topic Quiz (${mod.quiz.length} Questions)</button>` : ""}
                    </div>
                `;

                return `
                    <div class="module-card ${isExpanded ? "expanded" : ""}" id="module-card-${modIdx}">
                        <button type="button" class="module-trigger" data-mod-idx="${modIdx}" aria-expanded="${isExpanded}">
                            <div class="module-trigger-left">
                                <span class="module-index">${String(modIdx + 1).padStart(2, "0")}</span>
                                <div>
                                    <div class="module-title">${escapeHtml(mod.title)}</div>
                                    <div class="module-summary">${escapeHtml(mod.summary || `${modLessons.length} structured lessons`)}</div>
                                </div>
                            </div>
                            <div class="module-trigger-right">
                                <span class="badge ${modDoneCount === modLessons.length && modLessons.length > 0 ? "badge-beginner" : "badge-neutral"}">${modDoneCount}/${modLessons.length}</span>
                                <span class="module-chevron" aria-hidden="true">&#9656;</span>
                            </div>
                        </button>
                        <div class="subtopic-panel">
                            <div class="subtopic-list">${subtopicsHtml}</div>
                            ${(mod.practicalTask || (mod.quiz && mod.quiz.length)) ? extrasHtml : ""}
                        </div>
                    </div>
                `;
            }).join("");

            const projectsHtml = (course.projects || []).map((proj, pIdx) => `
                <article class="card">
                    <div class="flex-between">
                        <span class="badge badge-${proj.difficulty.toLowerCase()}">${escapeHtml(proj.difficulty)}</span>
                        <span class="badge badge-neutral">Capstone Project ${pIdx + 1}</span>
                    </div>
                    <h3 class="card-title">${escapeHtml(proj.title)}</h3>
                    <p class="card-desc">${escapeHtml(proj.description)}</p>
                    <div class="flex-gap">
                        ${(proj.skills || []).slice(0, 4).map(s => `<span class="badge badge-primary">${escapeHtml(s)}</span>`).join("")}
                    </div>
                    <div class="card-footer">
                        <span class="text-muted" style="font-size:0.82rem;">Step-by-step build guide</span>
                        <button type="button" class="btn btn-primary btn-sm open-project-btn" data-proj-idx="${pIdx}">Build Project &rarr;</button>
                    </div>
                </article>
            `).join("");

            root.innerHTML = `
                <div class="course-topbar">
                    <a href="technologies.html" class="btn btn-secondary btn-sm">&larr; Back to Courses</a>
                    <div class="flex-gap">
                        <button type="button" class="btn btn-secondary btn-sm" id="saveCourseToggle">
                            ${isSaved ? "&#9733; Saved Course" : "&#9734; Save Course"}
                        </button>
                        <a href="playground.html" class="btn btn-ghost btn-sm">Open Playground</a>
                    </div>
                </div>

                <section class="course-hero-card">
                    <div class="course-meta-row">
                        <span class="badge badge-primary">${escapeHtml(category)}</span>
                        <span class="badge badge-${diff.toLowerCase()}">${escapeHtml(diff)}</span>
                        <span class="badge badge-neutral">${(course.modules || []).length} Modules &middot; ${flatLessons.length} Lessons</span>
                    </div>
                    <h1 class="section-title">${escapeHtml(courseTitle)}: Complete Learning Path</h1>
                    <p class="section-subtitle" style="margin-top:10px; max-width:74ch;">${escapeHtml(course.intro)}</p>

                    <div class="course-prereq-grid">
                        <div class="info-box">
                            <h3>Prerequisites</h3>
                            <ul>${(course.prerequisites || ["No prior experience required"]).map(p => `<li>${escapeHtml(p)}</li>`).join("")}</ul>
                        </div>
                        <div class="info-box">
                            <h3>What You Will Master</h3>
                            <ul>${(course.outcomes || ["Core syntax, patterns, debugging, and real projects"]).map(o => `<li>${escapeHtml(o)}</li>`).join("")}</ul>
                        </div>
                    </div>

                    <div class="course-progress-box">
                        <div class="flex-between" style="margin-bottom:8px;">
                            <strong>Course Progress</strong>
                            <span>${prog.done} of ${prog.total} lessons completed (${prog.pct}%)</span>
                        </div>
                        <div class="progress-track"><div class="progress-fill" style="width:${prog.pct}%"></div></div>
                    </div>
                </section>

                <section aria-label="Course Modules">
                    <div class="curriculum-header">
                        <div>
                            <h2 style="font-size:1.4rem; font-weight:800;">Course Modules</h2>
                            <p class="text-muted" style="font-size:0.9rem;">Click any main topic heading to reveal its subtopics, then select a subtopic to open the lesson.</p>
                        </div>
                        ${uiState.expandedModules.size > 0 ? `<button type="button" class="btn btn-ghost btn-sm" id="collapseAllBtn">Collapse Open Topics</button>` : ""}
                    </div>
                    <div class="module-list">${modulesHtml}</div>
                </section>

                ${projectsHtml ? `
                    <section class="course-projects-section" aria-label="Course Projects">
                        <div class="curriculum-header">
                            <div>
                                <span class="section-eyebrow">Apply What You Learned</span>
                                <h2 style="font-size:1.4rem; font-weight:800;">Course Capstone Projects</h2>
                                <p class="text-muted" style="font-size:0.9rem;">Structured Beginner, Intermediate, and Advanced builds with step-by-step plans and starter code.</p>
                            </div>
                        </div>
                        <div class="grid-3">${projectsHtml}</div>
                    </section>
                ` : ""}
            `;

            document.getElementById("saveCourseToggle")?.addEventListener("click", () => {
                const saved = Store.toggleSaveCourse(courseId);
                showToast(saved ? `Saved ${courseTitle} to your dashboard.` : `Removed ${courseTitle} from saved courses.`);
                renderOutline();
            });

            document.getElementById("collapseAllBtn")?.addEventListener("click", () => {
                uiState.expandedModules.clear();
                renderOutline();
            });

            root.querySelectorAll(".module-trigger").forEach(btn => {
                btn.addEventListener("click", () => {
                    const idx = Number(btn.dataset.modIdx);
                    if (uiState.expandedModules.has(idx)) {
                        uiState.expandedModules.delete(idx);
                    } else {
                        uiState.expandedModules.add(idx);
                    }
                    renderOutline();
                });
            });

            root.querySelectorAll(".subtopic-btn").forEach(btn => {
                btn.addEventListener("click", () => {
                    uiState.lastOutlineScrollY = window.scrollY;
                    const flatIdx = Number(btn.dataset.flatIndex);
                    openLesson(flatIdx);
                });
            });

            root.querySelectorAll(".open-task-btn").forEach(btn => {
                btn.addEventListener("click", () => {
                    uiState.lastOutlineScrollY = window.scrollY;
                    openPracticalTask(Number(btn.dataset.modIdx));
                });
            });

            root.querySelectorAll(".open-quiz-btn").forEach(btn => {
                btn.addEventListener("click", () => {
                    uiState.lastOutlineScrollY = window.scrollY;
                    openQuiz(Number(btn.dataset.modIdx));
                });
            });

            root.querySelectorAll(".open-project-btn").forEach(btn => {
                btn.addEventListener("click", () => {
                    uiState.lastOutlineScrollY = window.scrollY;
                    openProject(Number(btn.dataset.projIdx));
                });
            });
        }

        function renderStructuredLessonBody(lesson) {
            // Support rich structured object OR migrated HTML body
            if (lesson.html) {
                return `<div class="lesson-block">${lesson.html}</div>`;
            }
            const parts = [];
            if (lesson.overview) {
                parts.push(`<div class="lesson-block"><h2>Overview &amp; Core Meaning</h2><p>${escapeHtml(lesson.overview)}</p>${lesson.why ? `<p><strong>Why it is used:</strong> ${escapeHtml(lesson.why)}</p>` : ""}</div>`);
            }
            if (lesson.prerequisites && lesson.prerequisites.length) {
                parts.push(`<div class="lesson-block"><h2>Prerequisites</h2><ul>${lesson.prerequisites.map(p => `<li>${escapeHtml(p)}</li>`).join("")}</ul></div>`);
            }
            if (lesson.steps && lesson.steps.length) {
                parts.push(`<div class="lesson-block"><h2>Step-by-Step Explanation</h2><ol>${lesson.steps.map(s => `<li>${escapeHtml(s)}</li>`).join("")}</ol></div>`);
            }
            if (lesson.syntax) {
                parts.push(`
                    <div class="lesson-block">
                        <h2>Syntax &amp; Rules</h2>
                        <div class="code-card">
                            <div class="code-card-header"><span>Syntax</span><div class="code-card-actions"><button type="button" class="code-btn" data-copy-target="1">Copy</button></div></div>
                            <pre><code>${escapeHtml(lesson.syntax)}</code></pre>
                        </div>
                    </div>
                `);
            }
            if (lesson.examples && lesson.examples.length) {
                parts.push(`<div class="lesson-block"><h2>Code Examples &amp; Expected Output</h2>`);
                lesson.examples.forEach((ex, i) => {
                    const playgroundBtn = ["html", "css", "javascript", "python"].includes(courseId)
                        ? `<a class="code-btn" href="playground.html?mode=${courseId === "python" ? "python" : "web"}">Playground</a>`
                        : "";
                    parts.push(`
                        <h3 style="font-size:1rem; margin:16px 0 6px;">Example ${i + 1}: ${escapeHtml(ex.title || "Practical Example")}</h3>
                        <div class="code-card">
                            <div class="code-card-header">
                                <span>${escapeHtml(ex.lang || courseTitle)}</span>
                                <div class="code-card-actions">
                                    ${playgroundBtn}
                                    <button type="button" class="code-btn" data-copy-target="1">Copy</button>
                                </div>
                            </div>
                            <pre><code>${escapeHtml(ex.code)}</code></pre>
                        </div>
                        ${ex.output ? `<div class="output-box"><span class="output-label">Expected Output</span>${escapeHtml(ex.output)}</div>` : ""}
                        ${ex.lineByLine && ex.lineByLine.length ? `
                            <p><strong>Line-by-line explanation:</strong></p>
                            <ul>${ex.lineByLine.map(line => `<li>${escapeHtml(line)}</li>`).join("")}</ul>
                        ` : ""}
                    `);
                });
                parts.push(`</div>`);
            }
            if (lesson.useCases && lesson.useCases.length) {
                parts.push(`<div class="lesson-block"><h2>Real-World Use Cases</h2><ul>${lesson.useCases.map(u => `<li>${escapeHtml(u)}</li>`).join("")}</ul></div>`);
            }
            if (lesson.commonErrors && lesson.commonErrors.length) {
                parts.push(`<div class="callout callout-warn"><h2 style="border:none; padding:0; margin:0 0 8px;">Common Errors &amp; How to Fix Them</h2><ul>${lesson.commonErrors.map(err => `<li>${escapeHtml(err)}</li>`).join("")}</ul></div>`);
            }
            if (lesson.bestPractices && lesson.bestPractices.length) {
                parts.push(`<div class="callout callout-tip"><h2 style="border:none; padding:0; margin:0 0 8px;">Best Practices &amp; Notes</h2><ul>${lesson.bestPractices.map(b => `<li>${escapeHtml(b)}</li>`).join("")}</ul></div>`);
            }
            if (lesson.recap) {
                parts.push(`<div class="callout callout-recap"><h2 style="border:none; padding:0; margin:0 0 8px;">Quick Recap</h2><p style="margin:0;">${escapeHtml(lesson.recap)}</p></div>`);
            }
            if (lesson.practice) {
                parts.push(`
                    <div class="lesson-block">
                        <h2>Practice Exercise</h2>
                        <p>${escapeHtml(lesson.practice)}</p>
                        ${lesson.solution ? `
                            <details class="practice-details">
                                <summary>Reveal Hint &amp; Reference Solution</summary>
                                <div class="code-card mt-2">
                                    <div class="code-card-header"><span>Reference Solution</span><div class="code-card-actions"><button type="button" class="code-btn" data-copy-target="1">Copy</button></div></div>
                                    <pre><code>${escapeHtml(lesson.solution)}</code></pre>
                                </div>
                            </details>
                        ` : ""}
                    </div>
                `);
            }
            return parts.join("");
        }

        function openLesson(flatIdx) {
            if (flatIdx < 0 || flatIdx >= flatLessons.length) return;
            uiState.view = "lesson";
            uiState.activeFlatIndex = flatIdx;
            const entry = flatLessons[flatIdx];
            uiState.expandedModules.add(entry.modIdx);

            Store.recordVisit(courseId, courseTitle, entry.moduleTitle, entry.lesson.title);
            const done = Store.isLessonComplete(courseId, entry.key);
            const prevItem = flatIdx > 0 ? flatLessons[flatIdx - 1] : null;
            const nextItem = flatIdx < flatLessons.length - 1 ? flatLessons[flatIdx + 1] : null;

            root.innerHTML = `
                <article class="lesson-view">
                    <div class="lesson-header-bar">
                        <div class="flex-gap">
                            <button type="button" class="btn btn-secondary btn-sm" id="backToTopicsBtn">&larr; Back to Topics</button>
                            <a href="technologies.html" class="btn btn-ghost btn-sm">Back to Courses</a>
                        </div>
                        <button type="button" class="btn ${done ? "btn-secondary" : "btn-primary"} btn-sm" id="toggleCompleteBtn">
                            ${done ? "&#10003; Lesson Completed" : "Mark Lesson as Complete"}
                        </button>
                    </div>

                    <div class="lesson-article" id="lessonArticleBody">
                        <div class="course-meta-row">
                            <span class="badge badge-primary">${escapeHtml(entry.moduleTitle)}</span>
                            <span class="badge badge-neutral">Lesson ${flatIdx + 1} of ${flatLessons.length}</span>
                        </div>
                        <h1>${escapeHtml(entry.lesson.title)}</h1>
                        <p class="lesson-subtitle">${escapeHtml(courseTitle)} Curriculum</p>

                        ${renderStructuredLessonBody(entry.lesson)}
                    </div>

                    <div class="lesson-footer-nav">
                        <button type="button" class="btn btn-secondary" id="prevLessonBtn" ${!prevItem ? "disabled style='opacity:0.45; cursor:not-allowed;'" : ""}>
                            &larr; ${prevItem ? `Previous: ${escapeHtml(prevItem.lesson.title)}` : "Previous Lesson"}
                        </button>
                        <button type="button" class="btn btn-ghost" id="bottomBackTopicsBtn">Topic List</button>
                        <button type="button" class="btn btn-primary" id="nextLessonBtn" ${!nextItem ? "disabled style='opacity:0.45; cursor:not-allowed;'" : ""}>
                            ${nextItem ? `Next: ${escapeHtml(nextItem.lesson.title)}` : "Next Lesson"} &rarr;
                        </button>
                    </div>
                </article>
            `;

            attachCopyButtons(document.getElementById("lessonArticleBody"));

            const goBackToOutline = () => {
                renderOutline();
                window.scrollTo({ top: uiState.lastOutlineScrollY || 0, behavior: "auto" });
            };

            document.getElementById("backToTopicsBtn").onclick = goBackToOutline;
            document.getElementById("bottomBackTopicsBtn").onclick = goBackToOutline;

            document.getElementById("toggleCompleteBtn").onclick = () => {
                const nowDone = Store.toggleLessonComplete(courseId, entry.key, flatLessons.length);
                showToast(nowDone ? `Completed "${entry.lesson.title}"!` : "Marked lesson as incomplete.");
                openLesson(flatIdx);
            };

            if (prevItem) {
                document.getElementById("prevLessonBtn").onclick = () => openLesson(flatIdx - 1);
            }
            if (nextItem) {
                document.getElementById("nextLessonBtn").onclick = () => openLesson(flatIdx + 1);
            }
            window.scrollTo({ top: 0, behavior: "smooth" });
        }

        function openPracticalTask(modIdx) {
            uiState.view = "task";
            uiState.activeModuleIdx = modIdx;
            const mod = course.modules[modIdx];
            const task = mod.practicalTask;
            root.innerHTML = `
                <article class="lesson-view">
                    <div class="lesson-header-bar">
                        <div class="flex-gap">
                            <button type="button" class="btn btn-secondary btn-sm" id="backToTopicsBtn">&larr; Back to Topics</button>
                            <a href="technologies.html" class="btn btn-ghost btn-sm">Back to Courses</a>
                        </div>
                        <span class="badge badge-accent">Topic Practical Task</span>
                    </div>
                    <div class="lesson-article" id="taskBody">
                        <h1>${escapeHtml(task.title)}</h1>
                        <p class="lesson-subtitle">${escapeHtml(mod.title)}</p>
                        <div class="lesson-block"><h2>Task Goal</h2><p>${escapeHtml(task.goal)}</p></div>
                        <div class="lesson-block"><h2>Steps to Complete</h2><ol>${(task.steps || []).map(s => `<li>${escapeHtml(s)}</li>`).join("")}</ol></div>
                        ${task.starter ? `
                            <div class="lesson-block">
                                <h2>Starter Code</h2>
                                <div class="code-card">
                                    <div class="code-card-header"><span>Starter</span><div class="code-card-actions"><button type="button" class="code-btn" data-copy-target="1">Copy</button></div></div>
                                    <pre><code>${escapeHtml(task.starter)}</code></pre>
                                </div>
                            </div>
                        ` : ""}
                        ${task.expected ? `<div class="output-box"><span class="output-label">Expected Result</span>${escapeHtml(task.expected)}</div>` : ""}
                    </div>
                </article>
            `;
            attachCopyButtons(document.getElementById("taskBody"));
            document.getElementById("backToTopicsBtn").onclick = () => {
                renderOutline();
                window.scrollTo({ top: uiState.lastOutlineScrollY || 0, behavior: "auto" });
            };
            window.scrollTo({ top: 0, behavior: "smooth" });
        }

        function openQuiz(modIdx) {
            uiState.view = "quiz";
            uiState.activeModuleIdx = modIdx;
            const mod = course.modules[modIdx];
            const questions = mod.quiz || [];
            root.innerHTML = `
                <article class="lesson-view">
                    <div class="lesson-header-bar">
                        <div class="flex-gap">
                            <button type="button" class="btn btn-secondary btn-sm" id="backToTopicsBtn">&larr; Back to Topics</button>
                            <a href="technologies.html" class="btn btn-ghost btn-sm">Back to Courses</a>
                        </div>
                        <span class="badge badge-primary">Module Check</span>
                    </div>
                    <div class="lesson-article">
                        <h1>Quiz: ${escapeHtml(mod.title)}</h1>
                        <p class="lesson-subtitle">Test your understanding before moving on.</p>
                        <form id="moduleQuizForm">
                            ${questions.map((q, qi) => `
                                <div class="quiz-question">
                                    <strong>Q${qi + 1}. ${escapeHtml(q.q)}</strong>
                                    <div class="quiz-options">
                                        ${q.options.map((opt, oi) => `
                                            <label class="quiz-option">
                                                <input type="radio" name="q_${qi}" value="${oi}">
                                                <span>${escapeHtml(opt)}</span>
                                            </label>
                                        `).join("")}
                                    </div>
                                    <div id="qFeedback_${qi}" class="mt-1" style="font-size:0.86rem;"></div>
                                </div>
                            `).join("")}
                            <div id="quizSummary" class="mb-2" style="font-weight:700;"></div>
                            <button type="submit" class="btn btn-primary">Check Answers</button>
                        </form>
                    </div>
                </article>
            `;
            document.getElementById("backToTopicsBtn").onclick = () => {
                renderOutline();
                window.scrollTo({ top: uiState.lastOutlineScrollY || 0, behavior: "auto" });
            };
            document.getElementById("moduleQuizForm").addEventListener("submit", e => {
                e.preventDefault();
                let score = 0;
                questions.forEach((q, qi) => {
                    const checked = root.querySelector(`input[name="q_${qi}"]:checked`);
                    const fb = document.getElementById(`qFeedback_${qi}`);
                    if (!checked) {
                        fb.innerHTML = `<span style="color:var(--warning);">Select an option to check.</span>`;
                        return;
                    }
                    const chosen = Number(checked.value);
                    if (chosen === q.answer) {
                        score++;
                        fb.innerHTML = `<span style="color:var(--success);">&#10003; Correct! ${escapeHtml(q.explanation || "")}</span>`;
                    } else {
                        fb.innerHTML = `<span style="color:var(--danger);">&#10007; Incorrect. Correct answer: <strong>${escapeHtml(q.options[q.answer])}</strong>. ${escapeHtml(q.explanation || "")}</span>`;
                    }
                });
                Store.saveQuizScore(courseId, mod.title, score, questions.length);
                document.getElementById("quizSummary").textContent = `Score: ${score} / ${questions.length}`;
                showToast(`Quiz scored: ${score}/${questions.length}`);
            });
            window.scrollTo({ top: 0, behavior: "smooth" });
        }

        function openProject(projIdx) {
            uiState.view = "project";
            uiState.activeProjectIdx = projIdx;
            const proj = course.projects[projIdx];
            root.innerHTML = `
                <article class="lesson-view">
                    <div class="lesson-header-bar">
                        <div class="flex-gap">
                            <button type="button" class="btn btn-secondary btn-sm" id="backToTopicsBtn">&larr; Back to Course Outline</button>
                            <a href="technologies.html" class="btn btn-ghost btn-sm">Back to Courses</a>
                        </div>
                        <span class="badge badge-${proj.difficulty.toLowerCase()}">${escapeHtml(proj.difficulty)} Project</span>
                    </div>
                    <div class="lesson-article" id="projectArticleBody">
                        <h1>${escapeHtml(proj.title)}</h1>
                        <p class="lesson-subtitle">${escapeHtml(proj.description)}</p>

                        <div class="lesson-block">
                            <h2>Skills &amp; Concepts Used</h2>
                            <div class="flex-gap">${(proj.skills || []).map(s => `<span class="badge badge-primary">${escapeHtml(s)}</span>`).join("")}</div>
                        </div>

                        <div class="lesson-block">
                            <h2>Requirements &amp; Expected Features</h2>
                            <ul>${(proj.requirements || []).map(r => `<li>${escapeHtml(r)}</li>`).join("")}</ul>
                        </div>

                        <div class="lesson-block">
                            <h2>Tools &amp; Setup Instructions</h2>
                            <p>${escapeHtml(proj.setup || "Use your local editor or Techspace Playground.")}</p>
                        </div>

                        <div class="lesson-block">
                            <h2>Step-by-Step Implementation Plan</h2>
                            <ol>${(proj.plan || []).map(step => `<li>${escapeHtml(step)}</li>`).join("")}</ol>
                        </div>

                        ${proj.starterCode ? `
                            <div class="lesson-block">
                                <h2>Starter Code</h2>
                                <div class="code-card">
                                    <div class="code-card-header"><span>Starter Implementation</span><div class="code-card-actions"><button type="button" class="code-btn" data-copy-target="1">Copy</button></div></div>
                                    <pre><code>${escapeHtml(proj.starterCode)}</code></pre>
                                </div>
                            </div>
                        ` : ""}

                        <div class="lesson-block">
                            <h2>How the Important Parts Work</h2>
                            <p>${escapeHtml(proj.explanation || "")}</p>
                        </div>

                        <div class="output-box"><span class="output-label">Expected Final Result</span>${escapeHtml(proj.expectedResult || "")}</div>

                        ${proj.extensions && proj.extensions.length ? `
                            <div class="callout callout-tip">
                                <h2 style="border:none; padding:0; margin:0 0 8px;">Optional Extension Challenges</h2>
                                <ul>${proj.extensions.map(ext => `<li>${escapeHtml(ext)}</li>`).join("")}</ul>
                            </div>
                        ` : ""}
                    </div>
                </article>
            `;
            attachCopyButtons(document.getElementById("projectArticleBody"));
            document.getElementById("backToTopicsBtn").onclick = () => {
                renderOutline();
                window.scrollTo({ top: uiState.lastOutlineScrollY || 0, behavior: "auto" });
            };
            window.scrollTo({ top: 0, behavior: "smooth" });
        }

        renderOutline();
    });
})();

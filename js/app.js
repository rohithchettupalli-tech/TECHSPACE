/* =========================================================
   TECHSPACE CORE RUNTIME
   - Persistent Student Store (localStorage, zero fake data)
   - Light / Dark Theme Toggle
   - Unified Navigation, Mobile Drawer & Footer
   - Global Search Modal (Technologies, Roadmaps, Projects)
   ========================================================= */

(function () {
    const STORAGE_KEY = "techspace_state_v1";
    const THEME_KEY = "techspace_theme";

    function todayISO() {
        const d = new Date();
        const y = d.getFullYear();
        const m = String(d.getMonth() + 1).padStart(2, "0");
        const day = String(d.getDate()).padStart(2, "0");
        return `${y}-${m}-${day}`;
    }

    function escapeHtml(str) {
        return String(str ?? "")
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#39;");
    }

    function defaultState() {
        return {
            profile: {
                name: "",
                targetRole: "Full-Stack Developer",
                bio: ""
            },
            enrolledCourses: [],
            savedCourses: [],
            completedLessons: {},
            courseTotals: {},
            recentLessons: [],
            activityDates: [],
            playgroundProjects: [],
            quizScores: {}
        };
    }

    function loadState() {
        try {
            const raw = localStorage.getItem(STORAGE_KEY);
            if (!raw) return defaultState();
            const parsed = JSON.parse(raw);
            return Object.assign(defaultState(), parsed || {});
        } catch (err) {
            console.warn("Could not read Techspace state:", err);
            return defaultState();
        }
    }

    function saveState(state) {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
        } catch (err) {
            console.warn("Could not save Techspace state:", err);
        }
    }

    const Store = {
        get() {
            return loadState();
        },
        update(mutator) {
            const state = loadState();
            mutator(state);
            saveState(state);
            return state;
        },
        setProfile(profile) {
            return this.update(s => {
                s.profile = Object.assign({}, s.profile, profile);
            });
        },
        enrollCourse(courseId) {
            return this.update(s => {
                if (!s.enrolledCourses.includes(courseId)) {
                    s.enrolledCourses.push(courseId);
                }
            });
        },
        toggleSaveCourse(courseId) {
            let saved = false;
            this.update(s => {
                const idx = s.savedCourses.indexOf(courseId);
                if (idx >= 0) {
                    s.savedCourses.splice(idx, 1);
                    saved = false;
                } else {
                    s.savedCourses.push(courseId);
                    saved = true;
                }
            });
            return saved;
        },
        isCourseSaved(courseId) {
            return this.get().savedCourses.includes(courseId);
        },
        setCourseTotal(courseId, total) {
            if (!courseId || !total) return;
            this.update(s => {
                s.courseTotals[courseId] = total;
            });
        },
        recordVisit(courseId, courseName, moduleTitle, lessonTitle) {
            return this.update(s => {
                if (!s.enrolledCourses.includes(courseId)) {
                    s.enrolledCourses.push(courseId);
                }
                s.recentLessons = s.recentLessons.filter(
                    item => !(item.courseId === courseId && item.lessonTitle === lessonTitle)
                );
                s.recentLessons.unshift({
                    courseId,
                    courseName,
                    moduleTitle,
                    lessonTitle,
                    visitedAt: new Date().toISOString()
                });
                s.recentLessons = s.recentLessons.slice(0, 12);
            });
        },
        toggleLessonComplete(courseId, lessonKey, totalLessons) {
            let isComplete = false;
            this.update(s => {
                if (!s.enrolledCourses.includes(courseId)) {
                    s.enrolledCourses.push(courseId);
                }
                if (totalLessons) s.courseTotals[courseId] = totalLessons;
                const list = s.completedLessons[courseId] || [];
                const idx = list.indexOf(lessonKey);
                if (idx >= 0) {
                    list.splice(idx, 1);
                    isComplete = false;
                } else {
                    list.push(lessonKey);
                    isComplete = true;
                    const today = todayISO();
                    if (!s.activityDates.includes(today)) {
                        s.activityDates.push(today);
                    }
                }
                s.completedLessons[courseId] = list;
            });
            return isComplete;
        },
        isLessonComplete(courseId, lessonKey) {
            const list = this.get().completedLessons[courseId] || [];
            return list.includes(lessonKey);
        },
        getCourseProgress(courseId, fallbackTotal) {
            const s = this.get();
            const done = (s.completedLessons[courseId] || []).length;
            const total = fallbackTotal || s.courseTotals[courseId] || 0;
            const pct = total > 0 ? Math.min(100, Math.round((done / total) * 100)) : 0;
            return { done, total, pct };
        },
        getTotalCompletedCount() {
            const s = this.get();
            return Object.values(s.completedLessons).reduce((acc, arr) => acc + arr.length, 0);
        },
        getStreak() {
            const dates = [...new Set(this.get().activityDates)].sort().reverse();
            if (!dates.length) return 0;
            const today = todayISO();
            const yesterdayDate = new Date();
            yesterdayDate.setDate(yesterdayDate.getDate() - 1);
            const yesterday = `${yesterdayDate.getFullYear()}-${String(yesterdayDate.getMonth() + 1).padStart(2, "0")}-${String(yesterdayDate.getDate()).padStart(2, "0")}`;

            if (dates[0] !== today && dates[0] !== yesterday) {
                return 0;
            }
            let streak = 1;
            let cursor = new Date(dates[0] + "T00:00:00");
            for (let i = 1; i < dates.length; i++) {
                cursor.setDate(cursor.getDate() - 1);
                const expected = `${cursor.getFullYear()}-${String(cursor.getMonth() + 1).padStart(2, "0")}-${String(cursor.getDate()).padStart(2, "0")}`;
                if (dates[i] === expected) {
                    streak++;
                } else {
                    break;
                }
            }
            return streak;
        },
        saveQuizScore(courseId, moduleKey, score, total) {
            this.update(s => {
                if (!s.quizScores[courseId]) s.quizScores[courseId] = {};
                s.quizScores[courseId][moduleKey] = { score, total, date: new Date().toISOString() };
            });
        },
        savePlaygroundProject(project) {
            this.update(s => {
                const idx = s.playgroundProjects.findIndex(p => p.id === project.id);
                if (idx >= 0) s.playgroundProjects[idx] = project;
                else s.playgroundProjects.unshift(project);
            });
        },
        deletePlaygroundProject(id) {
            this.update(s => {
                s.playgroundProjects = s.playgroundProjects.filter(p => p.id !== id);
            });
        },
        getBadges() {
            const s = this.get();
            const totalDone = this.getTotalCompletedCount();
            const streak = this.getStreak();
            const coursesStarted = s.enrolledCourses.length;
            const completedCourseCount = Object.keys(s.completedLessons).filter(cid => {
                const total = s.courseTotals[cid] || 0;
                return total > 0 && (s.completedLessons[cid] || []).length >= total;
            }).length;

            const defs = [
                { id: "first-step", title: "First Lesson", desc: "Complete your first lesson on Techspace", unlocked: totalDone >= 1 },
                { id: "five-lessons", title: "Consistent Learner", desc: "Complete 5 lessons across any courses", unlocked: totalDone >= 5 },
                { id: "twenty-lessons", title: "Deep Diver", desc: "Complete 20 lessons", unlocked: totalDone >= 20 },
                { id: "multi-tech", title: "Polyglot Explorer", desc: "Start 3 different technology courses", unlocked: coursesStarted >= 3 },
                { id: "streak-3", title: "3-Day Streak", desc: "Complete lessons on 3 consecutive days", unlocked: streak >= 3 },
                { id: "builder", title: "Code Builder", desc: "Save a project in the Coding Playground", unlocked: s.playgroundProjects.length >= 1 },
                { id: "course-finisher", title: "Course Finisher", desc: "Reach 100% completion in any course", unlocked: completedCourseCount >= 1 }
            ];
            return defs;
        },
        hasAnyActivity() {
            const s = this.get();
            return (
                this.getTotalCompletedCount() > 0 ||
                s.enrolledCourses.length > 0 ||
                s.savedCourses.length > 0 ||
                s.playgroundProjects.length > 0
            );
        },
        resetAll() {
            localStorage.removeItem(STORAGE_KEY);
        }
    };

    /* =========================================================
       THEME MANAGEMENT
       ========================================================= */
    function getPreferredTheme() {
        const saved = localStorage.getItem(THEME_KEY);
        if (saved === "light" || saved === "dark") return saved;
        return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches
            ? "dark"
            : "light";
    }

    function applyTheme(theme) {
        document.documentElement.setAttribute("data-theme", theme);
        localStorage.setItem(THEME_KEY, theme);
        const btn = document.getElementById("themeToggleBtn");
        if (btn) {
            btn.setAttribute("aria-label", theme === "dark" ? "Switch to light mode" : "Switch to dark mode");
            btn.innerHTML = theme === "dark" ? "&#9728; <span class='theme-text'>Light</span>" : "&#9790; <span class='theme-text'>Dark</span>";
        }
    }

    applyTheme(getPreferredTheme());

    /* =========================================================
       TOAST HELPER
       ========================================================= */
    function showToast(message) {
        let region = document.getElementById("toastRegion");
        if (!region) {
            region = document.createElement("div");
            region.id = "toastRegion";
            region.className = "toast-region";
            region.setAttribute("aria-live", "polite");
            document.body.appendChild(region);
        }
        const el = document.createElement("div");
        el.className = "toast";
        el.textContent = message;
        region.appendChild(el);
        setTimeout(() => el.remove(), 3000);
    }

    /* =========================================================
       HEADER, MOBILE DRAWER, GLOBAL SEARCH & FOOTER
       ========================================================= */
    const NAV_ITEMS = [
        { href: "index.html", label: "Home", key: "home" },
        { href: "technologies.html", label: "Technologies", key: "technologies" },
        { href: "roadmaps.html", label: "Roadmaps", key: "roadmaps" },
        { href: "projects.html", label: "Projects", key: "projects" },
        { href: "playground.html", label: "Playground", key: "playground" },
        { href: "ai-assistant.html", label: "AI Tutor", key: "ai" },
        { href: "dashboard.html", label: "Dashboard", key: "dashboard" }
    ];

    function detectActivePage() {
        const path = (location.pathname.split("/").pop() || "index.html").toLowerCase();
        if (path === "" || path === "index.html") return "home";
        if (path.includes("technolog") || path.includes("course")) return "technologies";
        if (path.includes("roadmap")) return "roadmaps";
        if (path.includes("project")) return "projects";
        if (path.includes("playground")) return "playground";
        if (path.includes("ai-assistant")) return "ai";
        if (path.includes("dashboard")) return "dashboard";
        return "";
    }

    function renderShell() {
        const activeKey = detectActivePage();
        const headerHost = document.getElementById("siteHeader");
        if (headerHost) {
            const linksHtml = NAV_ITEMS.map(item =>
                `<li><a href="${item.href}" class="${item.key === activeKey ? "active" : ""}">${item.label}</a></li>`
            ).join("");

            headerHost.innerHTML = `
                <div class="nav-inner">
                    <a href="index.html" class="brand" aria-label="Techspace Home">
                        <span class="brand-mark">&lt;/&gt;</span>
                        <span>Techspace</span>
                    </a>
                    <ul class="nav-links" aria-label="Primary navigation">
                        ${linksHtml}
                    </ul>
                    <div class="nav-actions">
                        <button type="button" class="icon-btn search-trigger" id="openGlobalSearchBtn" aria-label="Search Techspace (Ctrl+K)">
                            <span>&#128269; <span class="search-label">Search...</span></span>
                            <span class="kbd">Ctrl K</span>
                        </button>
                        <button type="button" class="icon-btn" id="themeToggleBtn" aria-label="Toggle color theme"></button>
                        <button type="button" class="icon-btn mobile-menu-btn" id="mobileMenuBtn" aria-expanded="false" aria-controls="mobileDrawer" aria-label="Open navigation menu">&#9776;</button>
                    </div>
                </div>
            `;
        }

        let drawer = document.getElementById("mobileDrawer");
        if (!drawer && headerHost) {
            drawer = document.createElement("div");
            drawer.id = "mobileDrawer";
            drawer.className = "mobile-drawer";
            drawer.setAttribute("aria-label", "Mobile navigation");
            drawer.innerHTML = `<nav>${NAV_ITEMS.map(item =>
                `<a href="${item.href}" class="${item.key === activeKey ? "active" : ""}">${item.label}</a>`
            ).join("")}</nav>`;
            headerHost.insertAdjacentElement("afterend", drawer);
        }

        const footerHost = document.getElementById("siteFooter");
        if (footerHost) {
            footerHost.innerHTML = `
                <div class="container">
                    <div class="footer-grid">
                        <div class="footer-col">
                            <a href="index.html" class="brand">
                                <span class="brand-mark">&lt;/&gt;</span>
                                <span>Techspace</span>
                            </a>
                            <p class="text-muted mt-2" style="font-size:0.9rem; max-width:34ch;">
                                Learn. Build. Shape Your Future. Structured technology courses, hands-on projects, career roadmaps, and interactive coding tools.
                            </p>
                        </div>
                        <div class="footer-col">
                            <h4>Learning</h4>
                            <ul class="footer-links">
                                <li><a href="technologies.html">Technology Explorer</a></li>
                                <li><a href="course.html?id=python">Python Course</a></li>
                                <li><a href="course.html?id=javascript">JavaScript Course</a></li>
                                <li><a href="roadmaps.html">Career Roadmaps</a></li>
                            </ul>
                        </div>
                        <div class="footer-col">
                            <h4>Build &amp; Practice</h4>
                            <ul class="footer-links">
                                <li><a href="playground.html">Coding Playground</a></li>
                                <li><a href="projects.html">Project Library</a></li>
                                <li><a href="ai-assistant.html">AI Learning Assistant</a></li>
                                <li><a href="dashboard.html">Student Dashboard</a></li>
                            </ul>
                        </div>
                        <div class="footer-col">
                            <h4>Contact &amp; Links</h4>
                            <ul class="footer-links">
                                <li><a href="mailto:Techspace@gmail.com">Techspace@gmail.com</a></li>
                                <li>Guntur, Andhra Pradesh</li>
                                <li><a href="tel:7993747939">+91 7993747939</a></li>
                                <li><a href="https://github.com/rohithchettupalli-tech/tech-space" target="_blank" rel="noopener noreferrer">GitHub Repository</a></li>
                            </ul>
                        </div>
                    </div>
                    <div class="footer-bottom">
                        <span>&copy; 2026 Techspace. Engineered for structured developer growth.</span>
                        <span>Built for static GitHub Pages + optional AI Tutor backend.</span>
                    </div>
                </div>
            `;
        }

        applyTheme(getPreferredTheme());
        bindGlobalEvents();
    }

    function bindGlobalEvents() {
        const themeBtn = document.getElementById("themeToggleBtn");
        if (themeBtn) {
            themeBtn.onclick = () => {
                const current = document.documentElement.getAttribute("data-theme") || "light";
                applyTheme(current === "dark" ? "light" : "dark");
            };
        }

        const menuBtn = document.getElementById("mobileMenuBtn");
        const drawer = document.getElementById("mobileDrawer");
        if (menuBtn && drawer) {
            menuBtn.onclick = () => {
                const open = drawer.classList.toggle("open");
                menuBtn.setAttribute("aria-expanded", String(open));
                menuBtn.innerHTML = open ? "&#10005;" : "&#9776;";
            };
        }

        const searchBtn = document.getElementById("openGlobalSearchBtn");
        if (searchBtn) {
            searchBtn.onclick = openSearchModal;
        }
    }

    /* =========================================================
       GLOBAL SEARCH MODAL
       ========================================================= */
    function ensureSearchModal() {
        let modal = document.getElementById("globalSearchModal");
        if (modal) return modal;
        modal = document.createElement("div");
        modal.id = "globalSearchModal";
        modal.className = "modal-backdrop";
        modal.setAttribute("role", "dialog");
        modal.setAttribute("aria-modal", "true");
        modal.setAttribute("aria-label", "Global search");
        modal.innerHTML = `
            <div class="modal-dialog">
                <div class="modal-search-bar">
                    <span aria-hidden="true">&#128269;</span>
                    <input type="search" id="globalSearchInput" placeholder="Search technologies, courses, roadmaps, or projects..." aria-label="Search technologies, roadmaps, and projects">
                    <button type="button" class="btn btn-ghost btn-sm" id="closeGlobalSearchBtn">Esc</button>
                </div>
                <div class="modal-results" id="globalSearchResults"></div>
            </div>
        `;
        document.body.appendChild(modal);

        modal.addEventListener("click", e => {
            if (e.target === modal) closeSearchModal();
        });
        document.getElementById("closeGlobalSearchBtn").onclick = closeSearchModal;
        document.getElementById("globalSearchInput").addEventListener("input", e => {
            renderSearchResults(e.target.value);
        });
        return modal;
    }

    function openSearchModal() {
        const modal = ensureSearchModal();
        modal.classList.add("open");
        const input = document.getElementById("globalSearchInput");
        input.value = "";
        renderSearchResults("");
        setTimeout(() => input.focus(), 20);
    }

    function closeSearchModal() {
        const modal = document.getElementById("globalSearchModal");
        if (modal) modal.classList.remove("open");
    }

    function renderSearchResults(query) {
        const host = document.getElementById("globalSearchResults");
        if (!host) return;
        const q = (query || "").trim().toLowerCase();
        const techs = window.TECHSPACE_TECHS || [];
        const roadmaps = window.TECHSPACE_ROADMAPS || [];
        const projects = window.TECHSPACE_PROJECTS || [];

        const matchedTechs = techs
            .filter(t => !q || t.name.toLowerCase().includes(q) || t.category.toLowerCase().includes(q) || t.desc.toLowerCase().includes(q))
            .slice(0, q ? 8 : 5);
        const matchedRoadmaps = roadmaps
            .filter(r => !q || r.title.toLowerCase().includes(q) || r.summary.toLowerCase().includes(q))
            .slice(0, 4);
        const matchedProjects = projects
            .filter(p => !q || p.title.toLowerCase().includes(q) || p.techs.join(" ").toLowerCase().includes(q))
            .slice(0, 4);

        const items = [];
        matchedTechs.forEach(t => {
            items.push(`
                <a class="search-result-item" href="course.html?id=${encodeURIComponent(t.id)}">
                    <div>
                        <strong>${escapeHtml(t.name)}</strong>
                        <div class="text-muted" style="font-size:0.82rem;">${escapeHtml(t.category)} &middot; ${escapeHtml(t.difficulty)}</div>
                    </div>
                    <span class="badge badge-primary">Course &rarr;</span>
                </a>
            `);
        });
        matchedRoadmaps.forEach(r => {
            items.push(`
                <a class="search-result-item" href="roadmaps.html#${encodeURIComponent(r.id)}">
                    <div>
                        <strong>${escapeHtml(r.title)} Roadmap</strong>
                        <div class="text-muted" style="font-size:0.82rem;">${escapeHtml(r.duration)} &middot; ${escapeHtml(r.level)}</div>
                    </div>
                    <span class="badge badge-accent">Roadmap &rarr;</span>
                </a>
            `);
        });
        matchedProjects.forEach(p => {
            items.push(`
                <a class="search-result-item" href="projects.html#${encodeURIComponent(p.id)}">
                    <div>
                        <strong>${escapeHtml(p.title)}</strong>
                        <div class="text-muted" style="font-size:0.82rem;">${escapeHtml(p.difficulty)} &middot; ${escapeHtml(p.techs.join(", "))}</div>
                    </div>
                    <span class="badge badge-neutral">Project &rarr;</span>
                </a>
            `);
        });

        host.innerHTML = items.length
            ? items.join("")
            : `<div class="empty-state" style="padding:28px;">No results found for "<strong>${escapeHtml(query)}</strong>". Try Python, React, Docker, or AI Engineer.</div>`;
    }

    document.addEventListener("keydown", e => {
        if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
            e.preventDefault();
            openSearchModal();
        } else if (e.key === "Escape") {
            closeSearchModal();
        }
    });

    document.addEventListener("DOMContentLoaded", renderShell);

    window.Techspace = {
        Store,
        escapeHtml,
        showToast,
        applyTheme,
        openSearchModal
    };
})();

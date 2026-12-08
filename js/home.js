/* =========================================================
   TECHSPACE HOMEPAGE RENDERER
   Populates categories, featured courses, roadmaps, projects,
   and real-data-only student progress summary.
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
    const { Store, escapeHtml, showToast } = window.Techspace;
    const categories = window.TECHSPACE_CATEGORIES || [];
    const techs = window.TECHSPACE_TECHS || [];
    const roadmaps = window.TECHSPACE_ROADMAPS || [];
    const projects = window.TECHSPACE_PROJECTS || [];

    // 1. Real Student Progress Strip (ONLY shown when real data exists)
    const progressSection = document.getElementById("realProgressSection");
    if (progressSection && Store.hasAnyActivity()) {
        const s = Store.get();
        const totalCompleted = Store.getTotalCompletedCount();
        const streak = Store.getStreak();
        const recent = s.recentLessons[0];
        progressSection.style.display = "block";
        progressSection.innerHTML = `
            <div class="container">
                <div class="real-progress-strip">
                    <div>
                        <span class="badge badge-primary">Your Saved Progress</span>
                        <h2 style="font-size:1.25rem; margin-top:6px;">
                            ${s.profile.name ? `Welcome back, ${escapeHtml(s.profile.name)}` : "Welcome back to Techspace"}
                        </h2>
                        <p class="text-muted" style="font-size:0.9rem;">
                            ${recent ? `Last visited: <strong>${escapeHtml(recent.courseName)}</strong> &middot; ${escapeHtml(recent.lessonTitle)}` : "Pick up right where you left off."}
                        </p>
                    </div>
                    <div class="real-stats-group">
                        <div class="stat-item">
                            <strong>${s.enrolledCourses.length}</strong>
                            <span>Active Courses</span>
                        </div>
                        <div class="stat-item">
                            <strong>${totalCompleted}</strong>
                            <span>Lessons Completed</span>
                        </div>
                        <div class="stat-item">
                            <strong>${streak}d</strong>
                            <span>Learning Streak</span>
                        </div>
                    </div>
                    <div class="flex-gap">
                        ${recent ? `<a href="course.html?id=${encodeURIComponent(recent.courseId)}" class="btn btn-primary btn-sm">Resume Lesson &rarr;</a>` : ""}
                        <a href="dashboard.html" class="btn btn-secondary btn-sm">Open Dashboard</a>
                    </div>
                </div>
            </div>
        `;
    }

    // 2. Update "Start Learning" CTA if student has a recent lesson
    const startBtn = document.getElementById("heroStartBtn");
    const recent = Store.get().recentLessons[0];
    if (startBtn && recent) {
        startBtn.href = `course.html?id=${encodeURIComponent(recent.courseId)}`;
        startBtn.textContent = `Resume ${recent.courseName} →`;
    }

    // 3. Technology Category Cards
    const catGrid = document.getElementById("homeCategoriesGrid");
    if (catGrid) {
        catGrid.innerHTML = categories.map(cat => {
            const count = techs.filter(t => t.category === cat.id || (t.tags && t.tags.includes(cat.id))).length;
            return `
                <a class="card" href="technologies.html?category=${encodeURIComponent(cat.id)}">
                    <div class="flex-between">
                        <div class="card-icon">${escapeHtml(cat.icon)}</div>
                        <span class="badge badge-neutral">${count} Techs</span>
                    </div>
                    <h3 class="card-title">${escapeHtml(cat.id)}</h3>
                    <p class="card-desc">${escapeHtml(cat.desc)}</p>
                    <div class="card-footer">
                        <span class="text-muted" style="font-size:0.84rem; font-weight:600;">Browse Category</span>
                        <span style="color:var(--primary); font-weight:700; font-size:0.88rem;">Explore &rarr;</span>
                    </div>
                </a>
            `;
        }).join("");
    }

    // 4. Popular Learning Paths (4 core paths on homepage)
    const pathsGrid = document.getElementById("homeRoadmapsGrid");
    if (pathsGrid) {
        const popularIds = ["frontend", "fullstack", "ai-engineer", "cloud-engineer"];
        const featuredPaths = roadmaps.filter(r => popularIds.includes(r.id));
        pathsGrid.innerHTML = featuredPaths.map(rm => `
            <div class="card">
                <div class="flex-between">
                    <span class="badge badge-accent">${escapeHtml(rm.duration)}</span>
                    <span class="badge badge-neutral">${rm.sequence.length} Steps</span>
                </div>
                <h3 class="card-title">${escapeHtml(rm.title)}</h3>
                <p class="card-desc">${escapeHtml(rm.summary)}</p>
                <div class="flex-gap" style="margin-top:4px;">
                    ${rm.skills.slice(0, 3).map(sk => `<span class="badge badge-neutral">${escapeHtml(sk)}</span>`).join("")}
                </div>
                <div class="card-footer">
                    <span class="text-muted" style="font-size:0.82rem;">${escapeHtml(rm.level)}</span>
                    <a href="roadmaps.html#${encodeURIComponent(rm.id)}" class="btn btn-secondary btn-sm">View Path &rarr;</a>
                </div>
            </div>
        `).join("");
    }

    // 5. Featured Courses
    const featuredGrid = document.getElementById("homeFeaturedGrid");
    if (featuredGrid) {
        const featured = techs.filter(t => t.featured).slice(0, 8);
        featuredGrid.innerHTML = featured.map(t => {
            const diffClass = `badge-${t.difficulty.toLowerCase()}`;
            const prog = Store.getCourseProgress(t.id);
            return `
                <div class="card">
                    <div class="flex-between">
                        <div class="card-icon">${escapeHtml(t.icon)}</div>
                        <span class="badge ${diffClass}">${escapeHtml(t.difficulty)}</span>
                    </div>
                    <h3 class="card-title">${escapeHtml(t.name)}</h3>
                    <p class="card-desc">${escapeHtml(t.desc)}</p>
                    ${prog.done > 0 ? `
                        <div>
                            <div class="flex-between" style="font-size:0.78rem; margin-bottom:4px;">
                                <span class="text-muted">Your Progress</span>
                                <strong>${prog.pct}%</strong>
                            </div>
                            <div class="progress-track"><div class="progress-fill" style="width:${prog.pct}%"></div></div>
                        </div>
                    ` : ""}
                    <div class="card-footer">
                        <span class="badge badge-neutral">${escapeHtml(t.category)}</span>
                        <a href="course.html?id=${encodeURIComponent(t.id)}" class="btn btn-primary btn-sm">Explore &rarr;</a>
                    </div>
                </div>
            `;
        }).join("");
    }

    // 6. Latest Projects
    const projectsGrid = document.getElementById("homeProjectsGrid");
    if (projectsGrid) {
        projectsGrid.innerHTML = projects.slice(0, 3).map(p => `
            <div class="card">
                <div class="flex-between">
                    <span class="badge badge-${p.difficulty.toLowerCase()}">${escapeHtml(p.difficulty)}</span>
                    <span class="badge badge-neutral">${escapeHtml(p.category)}</span>
                </div>
                <h3 class="card-title">${escapeHtml(p.title)}</h3>
                <p class="card-desc">${escapeHtml(p.description)}</p>
                <div class="flex-gap">
                    ${p.techs.map(tech => `<span class="badge badge-primary">${escapeHtml(tech)}</span>`).join("")}
                </div>
                <div class="card-footer">
                    <a href="projects.html#${encodeURIComponent(p.id)}" class="btn btn-secondary btn-sm">Project Guide &rarr;</a>
                    <a href="${escapeHtml(p.demoUrl)}" class="btn btn-ghost btn-sm">Open Tool</a>
                </div>
            </div>
        `).join("");
    }

    // 7. Contact Form Validation
    const contactForm = document.getElementById("homeContactForm");
    if (contactForm) {
        contactForm.addEventListener("submit", e => {
            e.preventDefault();
            const name = document.getElementById("contactName").value.trim();
            const email = document.getElementById("contactEmail").value.trim();
            const msg = document.getElementById("contactMessage").value.trim();
            const status = document.getElementById("contactStatus");

            if (name.length < 2) {
                status.textContent = "Please enter your name (at least 2 characters).";
                status.style.color = "var(--danger)";
                return;
            }
            if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
                status.textContent = "Please enter a valid email address.";
                status.style.color = "var(--danger)";
                return;
            }
            if (msg.length < 10) {
                status.textContent = "Please enter a message of at least 10 characters.";
                status.style.color = "var(--danger)";
                return;
            }

            const subject = encodeURIComponent(`Techspace Inquiry from ${name}`);
            const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${msg}`);
            status.innerHTML = `Message validated! Because Techspace runs on static GitHub Pages, <a href="mailto:Techspace@gmail.com?subject=${subject}&body=${body}" style="color:var(--primary); text-decoration:underline; font-weight:700;">click here to send via your email client</a> or email <strong>Techspace@gmail.com</strong>.`;
            status.style.color = "var(--success)";
            showToast("Contact message ready to send.");
            contactForm.reset();
        });
    }
});

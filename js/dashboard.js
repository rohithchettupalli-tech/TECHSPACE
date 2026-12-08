/* =========================================================
   TECHSPACE STUDENT DASHBOARD (100% REAL SAVED DATA)
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
    const { Store, escapeHtml, showToast } = window.Techspace;
    const techs = window.TECHSPACE_TECHS || [];
    const roadmaps = window.TECHSPACE_ROADMAPS || [];
    const root = document.getElementById("dashboardRoot");

    function render() {
        const state = Store.get();
        const totalCompleted = Store.getTotalCompletedCount();
        const streak = Store.getStreak();
        const badges = Store.getBadges();
        const unlockedCount = badges.filter(b => b.unlocked).length;

        const enrolledCards = state.enrolledCourses.map(cid => {
            const tech = techs.find(t => t.id === cid) || { id: cid, name: cid, icon: cid.slice(0, 2).toUpperCase(), category: "Course", difficulty: "Beginner" };
            const prog = Store.getCourseProgress(cid);
            return `
                <article class="card">
                    <div class="flex-between">
                        <div class="card-icon">${escapeHtml(tech.icon)}</div>
                        <span class="badge badge-primary">${prog.pct}% Complete</span>
                    </div>
                    <h3 class="card-title">${escapeHtml(tech.name)}</h3>
                    <p class="text-muted" style="font-size:0.88rem;">${prog.done}${prog.total ? ` of ${prog.total}` : ""} lessons completed</p>
                    <div class="progress-track"><div class="progress-fill" style="width:${prog.pct}%"></div></div>
                    <div class="card-footer">
                        <span class="badge badge-neutral">${escapeHtml(tech.category)}</span>
                        <a href="course.html?id=${encodeURIComponent(cid)}" class="btn btn-primary btn-sm">Continue &rarr;</a>
                    </div>
                </article>
            `;
        }).join("");

        const savedCards = state.savedCourses.map(cid => {
            const tech = techs.find(t => t.id === cid);
            if (!tech) return "";
            return `
                <article class="card">
                    <div class="flex-between">
                        <div class="card-icon">${escapeHtml(tech.icon)}</div>
                        <button type="button" class="btn btn-ghost btn-sm remove-saved-btn" data-id="${escapeHtml(cid)}">Remove</button>
                    </div>
                    <h3 class="card-title">${escapeHtml(tech.name)}</h3>
                    <p class="card-desc">${escapeHtml(tech.desc)}</p>
                    <div class="card-footer">
                        <span class="badge badge-${tech.difficulty.toLowerCase()}">${escapeHtml(tech.difficulty)}</span>
                        <a href="course.html?id=${encodeURIComponent(cid)}" class="btn btn-secondary btn-sm">Open &rarr;</a>
                    </div>
                </article>
            `;
        }).join("");

        const completedRows = [];
        Object.entries(state.completedLessons).forEach(([cid, list]) => {
            const tech = techs.find(t => t.id === cid);
            list.forEach(item => {
                const label = item.includes(":") ? item.split(":").slice(1).join(":") : item;
                completedRows.push({ cid, courseName: tech ? tech.name : cid, label });
            });
        });

        root.innerHTML = `
            <!-- Real Metrics Row -->
            <section class="grid-4 mb-3" aria-label="Learning Metrics">
                <div class="card">
                    <span class="text-muted" style="font-size:0.84rem; font-weight:600;">Enrolled Courses</span>
                    <strong style="font-size:2rem; color:var(--primary);">${state.enrolledCourses.length}</strong>
                    <span class="text-muted" style="font-size:0.8rem;">Courses you have opened</span>
                </div>
                <div class="card">
                    <span class="text-muted" style="font-size:0.84rem; font-weight:600;">Completed Lessons</span>
                    <strong style="font-size:2rem; color:var(--success);">${totalCompleted}</strong>
                    <span class="text-muted" style="font-size:0.8rem;">Marked complete manually</span>
                </div>
                <div class="card">
                    <span class="text-muted" style="font-size:0.84rem; font-weight:600;">Learning Streak</span>
                    <strong style="font-size:2rem; color:var(--warning);">${streak} ${streak === 1 ? "day" : "days"}</strong>
                    <span class="text-muted" style="font-size:0.8rem;">Consecutive active days</span>
                </div>
                <div class="card">
                    <span class="text-muted" style="font-size:0.84rem; font-weight:600;">Badges Earned</span>
                    <strong style="font-size:2rem; color:var(--accent);">${unlockedCount} / ${badges.length}</strong>
                    <span class="text-muted" style="font-size:0.8rem;">Unlocked via real milestones</span>
                </div>
            </section>

            <!-- Student Profile & Architecture Transparency -->
            <section class="grid-2 mb-3">
                <form id="profileForm" class="card">
                    <div class="flex-between">
                        <h2 class="card-title">Student Profile</h2>
                        <span class="badge badge-neutral">Local Browser Storage</span>
                    </div>
                    <label>
                        <span style="display:block; font-size:0.85rem; font-weight:600; margin-bottom:5px;">Full Name</span>
                        <input type="text" id="profName" class="input" style="width:100%;" value="${escapeHtml(state.profile.name)}" placeholder="Enter your name">
                    </label>
                    <label>
                        <span style="display:block; font-size:0.85rem; font-weight:600; margin-bottom:5px;">Target Career Role</span>
                        <select id="profRole" class="select" style="width:100%;">
                            ${roadmaps.map(r => `<option value="${escapeHtml(r.title)}" ${state.profile.targetRole === r.title ? "selected" : ""}>${escapeHtml(r.title)}</option>`).join("")}
                        </select>
                    </label>
                    <label>
                        <span style="display:block; font-size:0.85rem; font-weight:600; margin-bottom:5px;">Learning Goal</span>
                        <input type="text" id="profBio" class="input" style="width:100%;" value="${escapeHtml(state.profile.bio)}" placeholder="e.g., Build 3 full-stack projects this semester">
                    </label>
                    <button type="submit" class="btn btn-primary btn-sm" style="align-self:flex-start;">Save Profile</button>
                </form>

                <div class="card">
                    <h2 class="card-title">Recently Visited Lessons</h2>
                    ${state.recentLessons.length ? `
                        <div style="display:flex; flex-direction:column; gap:10px; margin-top:4px;">
                            ${state.recentLessons.slice(0, 5).map(r => `
                                <a href="course.html?id=${encodeURIComponent(r.courseId)}" class="quick-tile" style="flex-direction:row; justify-content:space-between; align-items:center;">
                                    <div>
                                        <strong>${escapeHtml(r.lessonTitle)}</strong>
                                        <span>${escapeHtml(r.courseName)} &middot; ${escapeHtml(r.moduleTitle)}</span>
                                    </div>
                                    <span style="color:var(--primary); font-weight:700; font-size:0.84rem;">Open &rarr;</span>
                                </a>
                            `).join("")}
                        </div>
                    ` : `
                        <div class="empty-state" style="padding:28px;">
                            <p>You haven't opened any lessons yet.</p>
                            <a href="technologies.html" class="btn btn-primary btn-sm mt-2">Browse Technologies &rarr;</a>
                        </div>
                    `}
                    <p class="text-muted mt-2" style="font-size:0.8rem;">
                        Note: On GitHub Pages static hosting, profile &amp; progress persist locally via <code>localStorage</code>. For multi-device accounts, see <code>server/README.md</code> for backend database &amp; session auth setup.
                    </p>
                </div>
            </section>

            <!-- Enrolled Courses -->
            <section class="mb-3">
                <div class="flex-between mb-2">
                    <h2 style="font-size:1.35rem; font-weight:800;">Enrolled Courses</h2>
                    <a href="technologies.html" class="btn btn-secondary btn-sm">Add More Courses</a>
                </div>
                ${state.enrolledCourses.length
                    ? `<div class="grid-3">${enrolledCards}</div>`
                    : `<div class="empty-state"><p>No courses started yet. Open any technology in the Explorer to begin tracking real completion %.</p><a href="course.html?id=python" class="btn btn-primary btn-sm mt-2">Start Python Course &rarr;</a></div>`
                }
            </section>

            <!-- Saved Courses -->
            <section class="mb-3">
                <h2 style="font-size:1.35rem; font-weight:800; margin-bottom:14px;">Saved Courses</h2>
                ${state.savedCourses.length
                    ? `<div class="grid-3">${savedCards}</div>`
                    : `<div class="empty-state"><p>Click the &#9734; Save icon on any course card to bookmark it here.</p></div>`
                }
            </section>

            <!-- Completed Lessons Log & Achievements -->
            <section class="grid-2">
                <div class="card">
                    <h2 class="card-title">Completed Lessons (${completedRows.length})</h2>
                    ${completedRows.length ? `
                        <ul style="padding-left:18px; max-height:260px; overflow:auto; color:var(--text-secondary); font-size:0.9rem;">
                            ${completedRows.map(row => `
                                <li style="margin-bottom:6px;">
                                    <a href="course.html?id=${encodeURIComponent(row.cid)}" style="color:var(--primary); font-weight:600;">${escapeHtml(row.courseName)}</a>: ${escapeHtml(row.label)}
                                </li>
                            `).join("")}
                        </ul>
                    ` : `<p class="text-muted" style="font-size:0.9rem;">No lessons marked complete yet. Lessons are only counted when you click "Mark Lesson as Complete".</p>`}
                </div>

                <div class="card">
                    <h2 class="card-title">Achievements &amp; Badges</h2>
                    <div style="display:grid; grid-template-columns:1fr; gap:10px; margin-top:4px;">
                        ${badges.map(b => `
                            <div style="display:flex; align-items:center; justify-content:space-between; gap:10px; padding:10px 12px; border-radius:10px; border:1px solid var(--border); background:${b.unlocked ? "var(--success-soft)" : "var(--bg-subtle)"}; opacity:${b.unlocked ? "1" : "0.7"};">
                                <div>
                                    <strong style="font-size:0.92rem;">${b.unlocked ? "&#127942;" : "&#128274;"} ${escapeHtml(b.title)}</strong>
                                    <div class="text-muted" style="font-size:0.8rem;">${escapeHtml(b.desc)}</div>
                                </div>
                                <span class="badge ${b.unlocked ? "badge-beginner" : "badge-neutral"}">${b.unlocked ? "Unlocked" : "Locked"}</span>
                            </div>
                        `).join("")}
                    </div>
                </div>
            </section>
        `;

        document.getElementById("profileForm").addEventListener("submit", e => {
            e.preventDefault();
            Store.setProfile({
                name: document.getElementById("profName").value.trim(),
                targetRole: document.getElementById("profRole").value,
                bio: document.getElementById("profBio").value.trim()
            });
            showToast("Student profile saved locally.");
            render();
        });

        root.querySelectorAll(".remove-saved-btn").forEach(btn => {
            btn.addEventListener("click", () => {
                Store.toggleSaveCourse(btn.dataset.id);
                showToast("Removed from saved courses.");
                render();
            });
        });
    }

    document.getElementById("exportDataBtn").addEventListener("click", () => {
        const blob = new Blob([JSON.stringify(Store.get(), null, 2)], { type: "application/json" });
        const a = document.createElement("a");
        a.href = URL.createObjectURL(blob);
        a.download = "techspace-progress.json";
        a.click();
        showToast("Exported techspace-progress.json");
    });

    document.getElementById("resetDataBtn").addEventListener("click", () => {
        if (confirm("Reset all locally saved Techspace progress, streaks, and saved playground projects?")) {
            Store.resetAll();
            showToast("All local progress cleared.");
            render();
        }
    });

    render();
});

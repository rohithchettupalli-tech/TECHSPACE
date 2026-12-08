/* =========================================================
   TECHSPACE CAREER ROADMAPS LOGIC (9 PATHS)
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
    const { Store, escapeHtml } = window.Techspace;
    const roadmaps = window.TECHSPACE_ROADMAPS || [];
    const techs = window.TECHSPACE_TECHS || [];
    const selector = document.getElementById("roadmapSelector");
    const detail = document.getElementById("roadmapDetail");

    let activeId = (location.hash || "").replace(/^#/, "") || (roadmaps[0] && roadmaps[0].id);
    if (!roadmaps.some(r => r.id === activeId)) activeId = roadmaps[0].id;

    function renderSelector() {
        selector.innerHTML = roadmaps.map(r => `
            <button type="button" role="tab" aria-selected="${r.id === activeId}" class="pill-btn ${r.id === activeId ? "active" : ""}" data-id="${escapeHtml(r.id)}">
                ${escapeHtml(r.title)}
            </button>
        `).join("");

        selector.querySelectorAll(".pill-btn").forEach(btn => {
            btn.addEventListener("click", () => {
                activeId = btn.dataset.id;
                history.replaceState(null, "", "#" + activeId);
                renderSelector();
                renderDetail();
            });
        });
    }

    function renderDetail() {
        const rm = roadmaps.find(r => r.id === activeId);
        if (!rm) return;

        const stepsHtml = rm.sequence.map(st => {
            const tech = techs.find(t => t.id === st.techId);
            const prog = Store.getCourseProgress(st.techId);
            return `
                <div class="card" style="flex-direction:row; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:16px;">
                    <div style="display:flex; align-items:flex-start; gap:14px; flex:1; min-width:240px;">
                        <div class="card-icon" style="background:var(--gradient-brand); color:#fff;">${String(st.step).padStart(2, "0")}</div>
                        <div>
                            <h3 style="font-size:1.06rem; font-weight:700;">${escapeHtml(st.title)}</h3>
                            <p class="text-muted" style="font-size:0.9rem; margin-top:2px;">${escapeHtml(st.note)}</p>
                            ${prog.done > 0 ? `<div class="mt-1" style="font-size:0.8rem; color:var(--success); font-weight:700;">Your progress: ${prog.pct}% (${prog.done}/${prog.total || "?"} lessons)</div>` : ""}
                        </div>
                    </div>
                    <div class="flex-gap">
                        ${tech ? `<span class="badge badge-${tech.difficulty.toLowerCase()}">${escapeHtml(tech.difficulty)}</span>` : ""}
                        <a href="course.html?id=${encodeURIComponent(st.techId)}" class="btn btn-primary btn-sm">Open Course &rarr;</a>
                    </div>
                </div>
            `;
        }).join("");

        detail.innerHTML = `
            <section class="card" style="padding:32px;">
                <div class="flex-between" style="margin-bottom:12px;">
                    <div class="flex-gap">
                        <span class="badge badge-primary">${escapeHtml(rm.duration)}</span>
                        <span class="badge badge-accent">${escapeHtml(rm.level)}</span>
                    </div>
                    <span class="badge badge-neutral">${rm.sequence.length} Ordered Steps</span>
                </div>

                <h2 class="section-title">${escapeHtml(rm.title)} Roadmap</h2>
                <p class="section-subtitle" style="margin-top:8px;">${escapeHtml(rm.summary)}</p>

                <div class="grid-2 mt-3">
                    <div style="background:var(--bg-subtle); border:1px solid var(--border); border-radius:12px; padding:18px;">
                        <h3 style="font-size:0.98rem; margin-bottom:8px;">Important Prerequisites</h3>
                        <ul style="padding-left:18px; color:var(--text-secondary); font-size:0.9rem;">
                            ${rm.prerequisites.map(p => `<li style="margin-bottom:4px;">${escapeHtml(p)}</li>`).join("")}
                        </ul>
                    </div>
                    <div style="background:var(--bg-subtle); border:1px solid var(--border); border-radius:12px; padding:18px;">
                        <h3 style="font-size:0.98rem; margin-bottom:8px;">Core Skills to Master</h3>
                        <div class="flex-gap">
                            ${rm.skills.map(s => `<span class="badge badge-primary">${escapeHtml(s)}</span>`).join("")}
                        </div>
                    </div>
                </div>

                <div class="mt-3">
                    <h3 style="font-size:1.2rem; font-weight:800; margin-bottom:12px;">Recommended Learning Sequence</h3>
                    <div style="display:flex; flex-direction:column; gap:12px;">
                        ${stepsHtml}
                    </div>
                </div>

                <div class="grid-2 mt-3">
                    <div style="background:var(--bg-subtle); border:1px solid var(--border); border-radius:12px; padding:18px;">
                        <h3 style="font-size:1rem; margin-bottom:8px;">Practical Portfolio Projects</h3>
                        <ul style="padding-left:18px; color:var(--text-secondary); font-size:0.92rem;">
                            ${rm.projects.map(p => `<li style="margin-bottom:6px;">${escapeHtml(p)}</li>`).join("")}
                        </ul>
                        <a href="projects.html" class="btn btn-secondary btn-sm mt-2">Explore Project Guides &rarr;</a>
                    </div>
                    <div style="background:var(--primary-soft); border:1px solid var(--border); border-left:4px solid var(--primary); border-radius:12px; padding:18px;">
                        <h3 style="font-size:1rem; margin-bottom:8px;">Career &amp; Interview Guidance</h3>
                        <p style="color:var(--text-secondary); font-size:0.92rem;">${escapeHtml(rm.careerGuidance)}</p>
                    </div>
                </div>
            </section>
        `;
    }

    window.addEventListener("hashchange", () => {
        const id = location.hash.replace(/^#/, "");
        if (roadmaps.some(r => r.id === id)) {
            activeId = id;
            renderSelector();
            renderDetail();
        }
    });

    renderSelector();
    renderDetail();
});

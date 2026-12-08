/* =========================================================
   TECHSPACE PROJECT LIBRARY LOGIC
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
    const { escapeHtml } = window.Techspace;
    const projects = window.TECHSPACE_PROJECTS || [];
    const searchEl = document.getElementById("projSearch");
    const diffEl = document.getElementById("projDifficulty");
    const pillsEl = document.getElementById("projCategoryPills");
    const gridEl = document.getElementById("projectsGrid");

    const cats = ["All", ...new Set(projects.map(p => p.category))];
    let activeCat = "All";

    function renderPills() {
        pillsEl.innerHTML = cats.map(c =>
            `<button type="button" class="pill-btn ${activeCat === c ? "active" : ""}" data-cat="${escapeHtml(c)}">${escapeHtml(c)}</button>`
        ).join("");
        pillsEl.querySelectorAll(".pill-btn").forEach(btn => {
            btn.addEventListener("click", () => {
                activeCat = btn.dataset.cat;
                renderPills();
                renderProjects();
            });
        });
    }

    function renderProjects() {
        const q = searchEl.value.trim().toLowerCase();
        const diff = diffEl.value;
        const filtered = projects.filter(p => {
            if (activeCat !== "All" && p.category !== activeCat) return false;
            if (diff !== "all" && p.difficulty !== diff) return false;
            if (q) {
                const hay = `${p.title} ${p.description} ${p.category} ${p.techs.join(" ")}`.toLowerCase();
                if (!hay.includes(q)) return false;
            }
            return true;
        });

        if (!filtered.length) {
            gridEl.innerHTML = `<div class="empty-state" style="grid-column:1/-1;"><h3>No projects match your filter</h3><p class="mt-1">Try switching difficulty or category back to All.</p></div>`;
            return;
        }

        gridEl.innerHTML = filtered.map(p => `
            <article class="card" id="${escapeHtml(p.id)}">
                <div class="flex-between">
                    <span class="badge badge-${p.difficulty.toLowerCase()}">${escapeHtml(p.difficulty)}</span>
                    <span class="badge badge-neutral">${escapeHtml(p.category)}</span>
                </div>
                <h2 class="card-title" style="font-size:1.25rem;">${escapeHtml(p.title)}</h2>
                <p class="card-desc">${escapeHtml(p.description)}</p>
                <div class="flex-gap">
                    ${p.techs.map(t => `<span class="badge badge-primary">${escapeHtml(t)}</span>`).join("")}
                </div>

                <div style="margin-top:8px;">
                    <strong style="font-size:0.88rem;">Project Objectives:</strong>
                    <ul style="padding-left:18px; margin-top:4px; font-size:0.88rem; color:var(--text-secondary);">
                        ${p.objectives.map(o => `<li>${escapeHtml(o)}</li>`).join("")}
                    </ul>
                </div>

                <details style="margin-top:6px; border:1px solid var(--border); border-radius:10px; padding:10px 14px; background:var(--bg-subtle);">
                    <summary style="cursor:pointer; font-weight:700; font-size:0.9rem; color:var(--primary);">Implementation Steps (${p.steps.length})</summary>
                    <ol style="padding-left:18px; margin-top:8px; font-size:0.88rem; color:var(--text-secondary);">
                        ${p.steps.map(s => `<li style="margin-bottom:4px;">${escapeHtml(s)}</li>`).join("")}
                    </ol>
                </details>

                <div class="card-footer">
                    <a href="${escapeHtml(p.githubUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm">GitHub Repo &nearr;</a>
                    <a href="${escapeHtml(p.demoUrl)}" class="btn btn-primary btn-sm">Live Demo / Guide &rarr;</a>
                </div>
            </article>
        `).join("");
    }

    searchEl.addEventListener("input", renderProjects);
    diffEl.addEventListener("change", renderProjects);
    renderPills();
    renderProjects();
});

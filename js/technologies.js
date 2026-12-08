/* =========================================================
   TECHSPACE TECHNOLOGY EXPLORER LOGIC
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
    const { Store, escapeHtml, showToast } = window.Techspace;
    const techs = window.TECHSPACE_TECHS || [];
    const categories = window.TECHSPACE_CATEGORIES || [];

    const searchInput = document.getElementById("techSearch");
    const difficultyFilter = document.getElementById("difficultyFilter");
    const sortSelect = document.getElementById("sortSelect");
    const savedOnlyToggle = document.getElementById("savedOnlyToggle");
    const categoryPills = document.getElementById("categoryPills");
    const techGrid = document.getElementById("techGrid");
    const resultsCount = document.getElementById("resultsCount");
    const noResults = document.getElementById("noTechResults");

    const params = new URLSearchParams(location.search);
    let activeCategory = params.get("category") || "All";
    if (activeCategory !== "All" && !categories.some(c => c.id === activeCategory)) {
        activeCategory = "All";
    }

    const diffRank = { Beginner: 1, Intermediate: 2, Advanced: 3 };

    function renderCategoryPills() {
        const allItems = [{ id: "All" }, ...categories];
        categoryPills.innerHTML = allItems.map(c => {
            const label = c.id === "All" ? `All (${techs.length})` : c.id;
            const active = activeCategory === c.id ? "active" : "";
            return `<button type="button" class="pill-btn ${active}" data-cat="${escapeHtml(c.id)}">${escapeHtml(label)}</button>`;
        }).join("");

        categoryPills.querySelectorAll(".pill-btn").forEach(btn => {
            btn.addEventListener("click", () => {
                activeCategory = btn.dataset.cat;
                renderCategoryPills();
                renderCards();
                const url = new URL(location.href);
                if (activeCategory === "All") url.searchParams.delete("category");
                else url.searchParams.set("category", activeCategory);
                history.replaceState(null, "", url.toString());
            });
        });
    }

    function renderCards() {
        const q = searchInput.value.trim().toLowerCase();
        const diff = difficultyFilter.value;
        const sort = sortSelect.value;
        const savedOnly = savedOnlyToggle.checked;

        let list = techs.filter(t => {
            if (activeCategory !== "All") {
                const matchesCat = t.category === activeCategory || (t.tags && t.tags.includes(activeCategory));
                if (!matchesCat) return false;
            }
            if (diff !== "all" && t.difficulty !== diff) return false;
            if (savedOnly && !Store.isCourseSaved(t.id)) return false;
            if (q) {
                const hay = `${t.name} ${t.category} ${(t.tags || []).join(" ")} ${t.desc}`.toLowerCase();
                if (!hay.includes(q)) return false;
            }
            return true;
        });

        if (sort === "az") {
            list = [...list].sort((a, b) => a.name.localeCompare(b.name));
        } else if (sort === "za") {
            list = [...list].sort((a, b) => b.name.localeCompare(a.name));
        } else if (sort === "difficulty") {
            list = [...list].sort((a, b) => (diffRank[a.difficulty] || 9) - (diffRank[b.difficulty] || 9) || a.name.localeCompare(b.name));
        }

        resultsCount.textContent = `Showing ${list.length} of ${techs.length} technologies${activeCategory !== "All" ? ` in ${activeCategory}` : ""}`;

        if (!list.length) {
            techGrid.innerHTML = "";
            noResults.style.display = "block";
            return;
        }
        noResults.style.display = "none";

        techGrid.innerHTML = list.map(t => {
            const isSaved = Store.isCourseSaved(t.id);
            const prog = Store.getCourseProgress(t.id);
            const diffBadge = `badge-${t.difficulty.toLowerCase()}`;
            return `
                <article class="card">
                    <div class="flex-between">
                        <div class="card-icon">${escapeHtml(t.icon)}</div>
                        <div class="flex-gap" style="gap:6px;">
                            <span class="badge ${diffBadge}">${escapeHtml(t.difficulty)}</span>
                            <button type="button" class="icon-btn save-course-btn" data-id="${escapeHtml(t.id)}" aria-label="${isSaved ? "Remove from saved courses" : "Save course"}" title="${isSaved ? "Saved" : "Save course"}" style="height:30px; padding:0 9px; font-size:0.85rem;">
                                ${isSaved ? "&#9733;" : "&#9734;"}
                            </button>
                        </div>
                    </div>
                    <h2 class="card-title">${escapeHtml(t.name)}</h2>
                    <p class="card-desc">${escapeHtml(t.desc)}</p>
                    ${prog.done > 0 ? `
                        <div>
                            <div class="flex-between" style="font-size:0.78rem; margin-bottom:4px;">
                                <span class="text-muted">${prog.done}${prog.total ? `/${prog.total}` : ""} lessons</span>
                                <strong>${prog.pct}%</strong>
                            </div>
                            <div class="progress-track"><div class="progress-fill" style="width:${prog.pct}%"></div></div>
                        </div>
                    ` : ""}
                    <div class="card-footer">
                        <span class="badge badge-neutral">${escapeHtml(t.category)}</span>
                        <a href="course.html?id=${encodeURIComponent(t.id)}" class="btn btn-primary btn-sm">Explore &rarr;</a>
                    </div>
                </article>
            `;
        }).join("");

        techGrid.querySelectorAll(".save-course-btn").forEach(btn => {
            btn.addEventListener("click", () => {
                const id = btn.dataset.id;
                const saved = Store.toggleSaveCourse(id);
                const tech = techs.find(x => x.id === id);
                showToast(saved ? `Saved ${tech ? tech.name : id} to your dashboard.` : `Removed ${tech ? tech.name : id} from saved courses.`);
                renderCards();
            });
        });
    }

    function resetAllFilters() {
        searchInput.value = "";
        difficultyFilter.value = "all";
        sortSelect.value = "default";
        savedOnlyToggle.checked = false;
        activeCategory = "All";
        history.replaceState(null, "", location.pathname);
        renderCategoryPills();
        renderCards();
    }

    searchInput.addEventListener("input", renderCards);
    difficultyFilter.addEventListener("change", renderCards);
    sortSelect.addEventListener("change", renderCards);
    savedOnlyToggle.addEventListener("change", renderCards);
    document.getElementById("resetFiltersBtn").addEventListener("click", resetAllFilters);
    document.getElementById("emptyResetBtn").addEventListener("click", resetAllFilters);

    renderCategoryPills();
    renderCards();
});

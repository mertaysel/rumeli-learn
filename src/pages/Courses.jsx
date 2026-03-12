import { useEffect, useMemo } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useApp } from "../context/AppContext.jsx";
import FilterPanel from "../components/course/FilterPanel.jsx";
import CourseCard from "../components/course/CourseCard.jsx";

export default function Courses() {
  const { state, dispatch, categories, levels } = useApp();
  const [params] = useSearchParams();
  const navigate = useNavigate();

  const view = params.get("view"); // popular | null

  useEffect(() => {
    const cat = params.get("cat");
    if (cat) dispatch({ type: "SET_FILTERS", payload: { category: cat } });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const filtered = useMemo(() => {
    let list = [...state.courses];

    if (view === "popular") {
      list = [...list]
        .sort((a, b) => b.studentCount - a.studentCount)
        .slice(0, 6);
    }

    const q = state.search.trim().toLowerCase();
    if (q) {
      list = list.filter(
        (c) =>
          c.title.toLowerCase().includes(q) ||
          c.description.toLowerCase().includes(q) ||
          c.instructor.toLowerCase().includes(q)
      );
    }

    if (state.filters.category !== "all")
      list = list.filter((c) => c.category === state.filters.category);
    if (state.filters.level !== "all")
      list = list.filter((c) => c.level === state.filters.level);

    if (state.sort === "price_asc") list.sort((a, b) => a.price - b.price);
    if (state.sort === "price_desc") list.sort((a, b) => b.price - a.price);
    if (state.sort === "rating_desc") list.sort((a, b) => b.rating - a.rating);

    return list;
  }, [state.courses, state.search, state.filters, state.sort, view]);

  return (
    <div className="grid gap-5 lg:grid-cols-[320px_1fr]">
      <aside>
        <FilterPanel
          categories={categories}
          levels={levels}
          filters={state.filters}
          sort={state.sort}
          onChangeFilters={(patch) =>
            dispatch({ type: "SET_FILTERS", payload: patch })
          }
          onChangeSort={(v) => dispatch({ type: "SET_SORT", payload: v })}
          onReset={() => {
            dispatch({ type: "SET_SEARCH", payload: "" });
            dispatch({
              type: "SET_FILTERS",
              payload: { category: "all", level: "all" },
            });
            dispatch({ type: "SET_SORT", payload: "none" });
          }}
        />
      </aside>

      <section>
        <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
          <div className="flex flex-wrap items-end gap-3">
            <h1 className="text-3xl font-black">
              {view === "popular" ? "Popüler Kurslar" : "Kurslar"}
            </h1>
            {view === "popular" && (
              <button
                type="button"
                className="btn-ghost px-3 py-2 text-sm"
                onClick={() => navigate("/kurslar")}
              >
                Tüm Kurslar
              </button>
            )}
          </div>
          <div className="text-sm text-slate-400">{filtered.length} sonuç</div>
        </div>

        {filtered.length === 0 ? (
          <div className="glass rounded-2xl p-8 text-center text-slate-300">
            Sonuç yok. Filtreleri değiştir veya aramayı temizle.
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {filtered.map((c) => (
              <CourseCard key={c.id} course={c} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}


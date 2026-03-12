import { useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { useApp } from "../context/AppContext.jsx";
import CourseCard from "../components/course/CourseCard.jsx";
import CourseCarousel from "../components/course/CourseCarousel.jsx";
import Button from "../components/ui/Button.jsx";

export default function Home() {
  const { state, categories } = useApp();
  const navigate = useNavigate();

  const featured = useMemo(
    () => [...state.courses].sort((a, b) => b.rating - a.rating),
    [state.courses]
  );

  const popular = useMemo(
    () =>
      [...state.courses]
        .sort((a, b) => b.studentCount - a.studentCount)
        .slice(0, 6),
    [state.courses]
  );

  return (
    <div className="space-y-10">
      <section className="grid gap-6 lg:grid-cols-2">
        <div className="glass rounded-3xl p-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-blue-500/20 bg-blue-600/15 px-3 py-1 text-xs font-bold text-blue-200">
            BLG331 • React + Tailwind
          </div>
          <h1 className="mt-4 text-4xl font-black leading-tight">
            RumeliLearn ile öğrenmeye{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">
              başla
            </span>
          </h1>
          <p className="mt-3 text-slate-300">
            “Bugün öğrendiğin bir şey, yarın kuracağın hayatın temelidir.”
          </p>

          <div className="mt-5 flex flex-wrap gap-2">
            <Button onClick={() => navigate("/kurslar")}>Kursları Keşfet</Button>
            <Button variant="ghost" onClick={() => navigate("/profil")}>
              Profil
            </Button>
          </div>

          <div className="mt-6 grid grid-cols-3 gap-3">
            <div className="glass rounded-2xl p-4 text-center">
              <div className="text-2xl font-black">{state.courses.length}+</div>
              <div className="text-xs text-slate-400">Kurs</div>
            </div>
            <div className="glass rounded-2xl p-4 text-center">
              <div className="text-2xl font-black">
                {state.user.enrolledCourses.length}
              </div>
              <div className="text-xs text-slate-400">Kayıtlı</div>
            </div>
            <div className="glass rounded-2xl p-4 text-center">
              <div className="text-2xl font-black">
                {state.user.favorites.length}
              </div>
              <div className="text-xs text-slate-400">Favori</div>
            </div>
          </div>
        </div>

        <div className="space-y-3">
          <div className="flex items-end justify-between gap-3">
            <h2 className="text-2xl font-extrabold">Popüler Kurslar</h2>
            <Button
              variant="ghost"
              onClick={() => navigate("/kurslar?view=popular")}
            >
              Tümünü Gör
            </Button>
          </div>
          <CourseCarousel courses={popular} />
        </div>
      </section>

      <section>
        <div className="mb-4 flex items-end justify-between gap-3">
          <h2 className="text-2xl font-extrabold">Öne Çıkan Kurslar</h2>
          <Button variant="ghost" onClick={() => navigate("/kurslar")}>
            Tümünü Gör
          </Button>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {featured.slice(0, 6).map((c) => (
            <CourseCard key={c.id} course={c} />
          ))}
        </div>
      </section>

      <section className="glass rounded-3xl p-6">
        <div className="text-2xl font-extrabold">Kategoriler</div>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {categories
            .filter((c) => c !== "all")
            .map((cat) => (
              <button
                key={cat}
                type="button"
                className="glass rounded-2xl p-4 text-left transition hover:bg-white/10"
                onClick={() =>
                  navigate(`/kurslar?cat=${encodeURIComponent(cat)}`)
                }
              >
                <div className="font-extrabold">{cat}</div>
                <div className="mt-1 text-xs text-slate-400">
                  Kursları görüntüle →
                </div>
              </button>
            ))}
        </div>
      </section>
    </div>
  );
}

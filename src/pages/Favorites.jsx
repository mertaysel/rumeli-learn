import { useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { useApp } from "../context/AppContext.jsx";
import CourseCard from "../components/course/CourseCard.jsx";
import Button from "../components/ui/Button.jsx";

export default function Favorites() {
  const { state } = useApp();
  const navigate = useNavigate();

  const favCourses = useMemo(
    () => state.courses.filter((c) => state.user.favorites.includes(c.id)),
    [state.courses, state.user.favorites]
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <h1 className="text-3xl font-black">Favoriler</h1>
        <div className="text-sm text-slate-400">{favCourses.length} kurs</div>
      </div>

      {favCourses.length === 0 ? (
        <div className="glass rounded-2xl p-8 text-center text-slate-300">
          Favorin yok.
          <div className="mt-4">
            <Button onClick={() => navigate("/kurslar")}>Kurslara Git</Button>
          </div>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {favCourses.map((c) => (
            <CourseCard key={c.id} course={c} />
          ))}
        </div>
      )}
    </div>
  );
}

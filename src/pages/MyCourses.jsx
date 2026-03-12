import { useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { useApp } from "../context/AppContext.jsx";
import ProgressBar from "../components/ui/ProgressBar.jsx";
import Button from "../components/ui/Button.jsx";

function IconTrash() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-4 w-4"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      aria-hidden="true"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M6 7h12M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2m-7 0 1 14h6l1-14"
      />
    </svg>
  );
}

export default function MyCourses() {
  const { state, dispatch } = useApp();
  const navigate = useNavigate();

  const list = useMemo(() => {
    return state.user.enrolledCourses
      .map((e) => {
        const course = state.courses.find((c) => c.id === e.courseId);
        return course ? { course, progress: e.progress } : null;
      })
      .filter(Boolean);
  }, [state.user.enrolledCourses, state.courses]);

  const ongoing = list.filter((x) => x.progress < 100);
  const completed = list.filter((x) => x.progress >= 100);

  const removeCourse = (courseId) => {
    dispatch({ type: "UNENROLL_COURSE", payload: courseId });
    dispatch({
      type: "OPEN_MODAL",
      payload: {
        title: "Kayıt kaldırıldı",
        message: "Kurs, kurslarımdan çıkarıldı.",
      },
    });
  };

  if (list.length === 0) {
    return (
      <div className="glass rounded-2xl p-8 text-center text-slate-300">
        Henüz kayıtlı kurs yok. <br />
        <Button className="mt-4" onClick={() => navigate("/kurslar")}>
          Kurslara Git
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <h1 className="text-3xl font-black">Kurslarım</h1>
        <div className="text-sm text-slate-400">{list.length} kurs</div>
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        <section className="space-y-3">
          <h2 className="text-xl font-extrabold">Devam Edenler</h2>
          {ongoing.length === 0 ? (
            <div className="glass rounded-2xl p-6 text-slate-300">
              Devam eden kurs yok.
            </div>
          ) : (
            ongoing.map(({ course, progress }) => (
              <div key={course.id} className="glass rounded-2xl p-4 flex gap-4">
                <div className="shrink-0">
                  <img
                    src={course.image}
                    alt={course.title}
                    className="h-20 w-28 rounded-2xl object-cover border border-white/10"
                  />
                </div>

                <div className="flex-1">
                  <div className="font-extrabold">{course.title}</div>
                  <div className="text-sm text-slate-400">
                    {course.instructor} • {course.level}
                  </div>
                  <div className="mt-3">
                    <ProgressBar value={progress} />
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <Button onClick={() => navigate(`/kurs/${course.id}`)}>
                    Devam
                  </Button>
                  <Button
                    variant="ghost"
                    onClick={() =>
                      dispatch({
                        type: "UPDATE_PROGRESS",
                        payload: {
                          courseId: course.id,
                          progress: Math.min(100, progress + 10),
                        },
                      })
                    }
                  >
                    +10%
                  </Button>
                  <Button
                    variant="ghost"
                    className="border-red-500/30 bg-red-500/10 hover:bg-red-500/15"
                    onClick={() => removeCourse(course.id)}
                  >
                    <IconTrash />
                    Sil
                  </Button>
                </div>
              </div>
            ))
          )}
        </section>

        <aside className="space-y-3">
          <h2 className="text-xl font-extrabold">Tamamlananlar</h2>
          {completed.length === 0 ? (
            <div className="glass rounded-2xl p-6 text-slate-300">
              Tamamlanan kurs yok.
            </div>
          ) : (
            completed.map(({ course, progress }) => (
              <div key={course.id} className="glass rounded-2xl p-4 flex gap-4">
                <div className="shrink-0">
                  <img
                    src={course.image}
                    alt={course.title}
                    className="h-20 w-28 rounded-2xl object-cover border border-white/10"
                  />
                </div>

                <div className="flex-1">
                  <div className="font-extrabold">{course.title}</div>
                  <div className="text-sm text-slate-400">
                    {course.instructor}
                  </div>
                  <div className="mt-3">
                    <ProgressBar value={progress} />
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <Button
                    variant="ghost"
                    onClick={() => navigate(`/kurs/${course.id}`)}
                  >
                    İncele
                  </Button>
                  <Button
                    variant="ghost"
                    className="border-red-500/30 bg-red-500/10 hover:bg-red-500/15"
                    onClick={() => removeCourse(course.id)}
                  >
                    <IconTrash />
                    Sil
                  </Button>
                </div>
              </div>
            ))
          )}
        </aside>
      </div>
    </div>
  );
}

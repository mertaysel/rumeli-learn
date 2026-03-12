import { useMemo } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useApp } from "../context/AppContext.jsx";
import Button from "../components/ui/Button.jsx";
import Rating from "../components/ui/Rating.jsx";
import ProgressBar from "../components/ui/ProgressBar.jsx";
import Curriculum from "../components/course/Curriculum.jsx";
import ReviewList from "../components/course/ReviewList.jsx";
import InstructorCard from "../components/course/InstructorCard.jsx";
import { formatPrice } from "../utils/helpers.js";

export default function CourseDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { state, dispatch } = useApp();

  const course = useMemo(
    () => state.courses.find((c) => c.id === id),
    [state.courses, id]
  );
  const enrolled = course
    ? state.user.enrolledCourses.find((x) => x.courseId === course.id)
    : null;
  const isFav = course ? state.user.favorites.includes(course.id) : false;

  if (!course) {
    return (
      <div className="glass rounded-2xl p-8 text-center">
        <div className="text-2xl font-black">Kurs bulunamadı</div>
        <Button className="mt-4" onClick={() => navigate("/kurslar")}>
          Kurslara Dön
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <section className="glass overflow-hidden rounded-3xl">
        <div className="grid lg:grid-cols-2">
          <div className="relative">
            <img
              src={course.image}
              alt={course.title}
              className="h-72 w-full object-cover lg:h-full"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/10 to-transparent" />
            <div className="absolute bottom-4 left-4 flex gap-2">
              <span className="pill">{course.category}</span>
              <span className="pill text-slate-300">{course.level}</span>
            </div>
          </div>

          <div className="p-6">
            <h1 className="text-3xl font-black">{course.title}</h1>
            <p className="mt-2 text-slate-300">{course.description}</p>

            <div className="mt-4 flex flex-wrap items-center gap-3">
              <Rating value={course.rating} />
              <div className="text-sm text-slate-400">
                {course.reviewCount.toLocaleString("tr-TR")} yorum •{" "}
                {course.studentCount.toLocaleString("tr-TR")} öğrenci
              </div>
            </div>

            <div className="mt-5 grid grid-cols-3 gap-3">
              <div className="glass rounded-2xl p-3">
                <div className="text-xs text-slate-400">Süre</div>
                <div className="font-extrabold">{course.duration}</div>
              </div>
              <div className="glass rounded-2xl p-3">
                <div className="text-xs text-slate-400">Ders</div>
                <div className="font-extrabold">{course.lessonCount}</div>
              </div>
              <div className="glass rounded-2xl p-3">
                <div className="text-xs text-slate-400">Fiyat</div>
                <div className="font-extrabold">
                  {formatPrice(course.price)}
                </div>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap gap-2">
              <Button
                variant="ghost"
                className={isFav ? "border-blue-500/40 bg-blue-600/15" : ""}
                onClick={() =>
                  dispatch({ type: "TOGGLE_FAVORITE", payload: course.id })
                }
              >
                {isFav ? "Favoriden Çıkar" : "Favorilere Ekle"}
              </Button>

              <Button
                onClick={() => {
                  if (enrolled) return;

                  dispatch({ type: "ENROLL_COURSE", payload: course.id });
                  dispatch({
                    type: "OPEN_MODAL",
                    payload: {
                      title: "Kayıt",
                      message: "Kursa kaydolundu! Kurslarım sayfasına eklendi.",
                    },
                  });
                }}
              >
                {enrolled ? "Kayıtlı" : "Kursa Kaydol"}
              </Button>

              <Button variant="ghost" onClick={() => navigate("/kurslarim")}>
                Kurslarım
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="grid gap-5 lg:grid-cols-[1.2fr_.8fr]">
        <div className="space-y-5">
          <div>
            <h2 className="text-2xl font-extrabold">Müfredat</h2>
            <div className="mt-3">
              <Curriculum curriculum={course.curriculum} />
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-extrabold">Yorumlar</h2>
            <div className="mt-3">
              <ReviewList reviews={course.reviews} />
            </div>
          </div>
        </div>

        <aside className="space-y-5">
          <div>
            <h2 className="text-2xl font-extrabold">Eğitmen</h2>
            <div className="mt-3">
              <InstructorCard
                name={course.instructor}
                image={course.instructorImage}
                bio="Kısa biyografi: Bol pratikli anlatım ve proje odaklı eğitim yaklaşımı."
              />
            </div>
          </div>

          <div className="glass rounded-2xl p-4">
            <div className="text-lg font-extrabold">İlerleme</div>
            {!enrolled ? (
              <p className="mt-2 text-sm text-slate-400">
                İlerleme görmek için önce kursa kaydol.
              </p>
            ) : (
              <>
                <div className="mt-3">
                  <ProgressBar value={enrolled.progress} />
                </div>
              </>
            )}
          </div>
        </aside>
      </section>
    </div>
  );
}

import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useApp } from "../../context/AppContext.jsx";
import Rating from "../ui/Rating.jsx";
import Button from "../ui/Button.jsx";
import { formatPrice } from "../../utils/helpers.js";

function IconStar({ filled }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={`h-5 w-5 ${filled ? "text-amber-300" : "text-slate-200"}`}
      fill={filled ? "currentColor" : "none"}
      stroke="currentColor"
      strokeWidth="2"
      aria-hidden="true"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M11.48 3.5a.6.6 0 0 1 1.04 0l2.7 5.47a.6.6 0 0 0 .46.33l6.04.88a.6.6 0 0 1 .33 1.02l-4.37 4.26a.6.6 0 0 0-.17.53l1.03 6.02a.6.6 0 0 1-.87.64l-5.4-2.84a.6.6 0 0 0-.56 0l-5.4 2.84a.6.6 0 0 1-.87-.64l1.03-6.02a.6.6 0 0 0-.17-.53L1.95 11.2a.6.6 0 0 1 .33-1.02l6.04-.88a.6.6 0 0 0 .46-.33l2.7-5.47Z"
      />
    </svg>
  );
}

function IconCart() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-5 w-5 text-slate-200"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      aria-hidden="true"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M3 3h2l2.2 11.2a2 2 0 0 0 2 1.6h7.7a2 2 0 0 0 2-1.6L22 7H6.1"
      />
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M9 21a1 1 0 1 0 0-2 1 1 0 0 0 0 2ZM18 21a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z"
      />
    </svg>
  );
}

export default function CourseCard({ course }) {
  const { state, dispatch } = useApp();
  const navigate = useNavigate();
  const isFav = state.user.favorites.includes(course.id);
  const [infoOpen, setInfoOpen] = useState(false);

  return (
    <div className="glass overflow-hidden rounded-2xl shadow-lg transition hover:translate-y-[-2px] hover:bg-white/10">
      <div className="relative">
        <Link to={`/kurs/${course.id}`} className="block">
          <img
            className="h-44 w-full object-cover"
            src={course.image}
            alt={course.title}
          />
        </Link>

        <div className="absolute right-3 top-3 flex items-center gap-2">
          <button
            type="button"
            className={`grid h-10 w-10 place-items-center rounded-2xl border border-white/10 bg-slate-950/60 backdrop-blur transition hover:bg-slate-950/75 ${
              isFav ? "ring-1 ring-amber-300/40" : ""
            }`}
            aria-label={isFav ? "Favoriden çıkar" : "Favorilere ekle"}
            onClick={() =>
              dispatch({ type: "TOGGLE_FAVORITE", payload: course.id })
            }
          >
            <IconStar filled={isFav} />
          </button>

          <div
            className="relative"
            onMouseEnter={() => setInfoOpen(true)}
            onMouseLeave={() => setInfoOpen(false)}
            onFocusCapture={() => setInfoOpen(true)}
            onBlurCapture={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget)) setInfoOpen(false);
            }}
          >
            <button
              type="button"
              className="grid h-10 w-10 place-items-center rounded-2xl border border-white/10 bg-slate-950/60 backdrop-blur transition hover:bg-slate-950/75"
              aria-label="Kurs bilgisi ve kayıt"
              onClick={() => setInfoOpen((v) => !v)}
            >
              <IconCart />
            </button>

            <div
              className={`absolute right-0 top-full z-20 mt-2 w-[300px] rounded-2xl border border-white/10 bg-slate-950/85 p-4 text-sm shadow-xl backdrop-blur transition ${
                infoOpen
                  ? "translate-y-0 opacity-100"
                  : "pointer-events-none translate-y-1 opacity-0"
              }`}
              role="dialog"
              aria-label="Kurs bilgisi"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="font-extrabold leading-tight">{course.title}</div>
                <div className="pill whitespace-nowrap">
                  {formatPrice(course.price)}
                </div>
              </div>

              <div className="mt-2 text-slate-300">{course.description}</div>

              <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                <Rating value={course.rating} />
                <div className="text-xs text-slate-400">
                  {course.duration} · {course.lessonCount} ders
                </div>
              </div>

              <div className="mt-3 text-xs text-slate-400">
                Eğitmen: <span className="text-slate-200">{course.instructor}</span>
              </div>

              <Button
                className="mt-4 w-full"
                onClick={() => {
                  setInfoOpen(false);
                  navigate(`/kurs/${course.id}`);
                }}
              >
                Kurs detayına git
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="p-4">
        <div className="mb-3 flex flex-wrap gap-2">
          <span className="pill">{course.category}</span>
          <span className="pill text-slate-300">{course.level}</span>
        </div>

        <Link
          to={`/kurs/${course.id}`}
          className="block text-lg font-extrabold hover:text-white"
        >
          {course.title}
        </Link>
        <div className="mt-1 text-sm text-slate-400">{course.instructor}</div>

        <div className="mt-3 flex items-center justify-between gap-3">
          <Rating value={course.rating} />
          <div className="text-sm font-black text-slate-200">
            {formatPrice(course.price)}
          </div>
        </div>
      </div>
    </div>
  );
}

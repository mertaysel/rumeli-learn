import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import Button from "../ui/Button.jsx";

export default function CourseCarousel({ courses }) {
  const navigate = useNavigate();
  const [i, setI] = useState(0);

  const slides = useMemo(() => courses.slice(0, 5), [courses]);
  const current = slides[i] ?? slides[0];

  if (!current) return null;

  return (
    <div className="glass overflow-hidden rounded-3xl shadow-glow">
      <div className="grid gap-0 lg:grid-cols-2">
        <div className="relative">
          <img
            src={current.image}
            alt={current.title}
            className="h-64 w-full object-cover lg:h-full"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/10 to-transparent" />

          <div className="absolute bottom-4 left-4 flex gap-2">
            {slides.map((_, idx) => (
              <button
                key={idx}
                className={`h-2.5 w-2.5 rounded-full ${
                  idx === i ? "bg-blue-400" : "bg-white/30"
                }`}
                onClick={() => setI(idx)}
                aria-label={`slide ${idx + 1}`}
              />
            ))}
          </div>
        </div>

        <div className="p-6">
          <div className="flex flex-wrap gap-2">
            <span className="pill">{current.category}</span>
            <span className="pill text-slate-300">{current.level}</span>
          </div>

          <h2 className="mt-3 text-2xl font-extrabold">{current.title}</h2>
          <p className="mt-2 text-slate-300">{current.description}</p>

          <div className="mt-5 flex flex-wrap gap-2">
            <Button onClick={() => navigate(`/kurs/${current.id}`)}>
              Detaya Git
            </Button>
            <Button
              variant="ghost"
              onClick={() => setI((p) => (p + 1) % slides.length)}
            >
              Sonraki
            </Button>
          </div>

          <div className="mt-5 text-xs text-slate-400">
            {current.studentCount.toLocaleString("tr-TR")} öğrenci •{" "}
            {current.reviewCount.toLocaleString("tr-TR")} yorum
          </div>
        </div>
      </div>
    </div>
  );
}

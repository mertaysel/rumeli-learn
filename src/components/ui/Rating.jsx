export default function Rating({ value = 0 }) {
  const full = Math.floor(value);
  const stars = Array.from({ length: 5 }).map((_, i) => (i < full ? "★" : "☆"));

  return (
    <div className="flex items-center gap-2">
      <div className="text-amber-300 tracking-wide">{stars.join(" ")}</div>
      <div className="text-sm font-bold text-slate-300">{value.toFixed(1)}</div>
    </div>
  );
}


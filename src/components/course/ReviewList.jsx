import Rating from "../ui/Rating.jsx";

export default function ReviewList({ reviews }) {
  return (
    <div className="space-y-3">
      {reviews.map((r, i) => (
        <div key={i} className="glass rounded-2xl p-4">
          <div className="flex flex-wrap items-center gap-3">
            <div className="font-extrabold">{r.user}</div>
            <Rating value={r.rating} />
            <div className="text-xs text-slate-400">{r.date}</div>
          </div>
          <div className="mt-2 text-slate-300">{r.comment}</div>
        </div>
      ))}
    </div>
  );
}

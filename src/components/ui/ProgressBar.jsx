export default function ProgressBar({ value = 0 }) {
  return (
    <div className="w-full">
      <div className="h-3 w-full overflow-hidden rounded-full bg-white/10 border border-white/10">
        <div
          className="h-full rounded-full bg-gradient-to-r from-blue-500 to-cyan-400"
          style={{ width: `${value}%` }}
        />
      </div>
      <div className="mt-2 text-xs text-slate-400">{value}%</div>
    </div>
  );
}

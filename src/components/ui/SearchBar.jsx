export default function SearchBar({
  value = "",
  onChange,
  onSubmit,
  placeholder,
}) {
  return (
    <form
      className="flex items-center gap-2"
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit?.();
      }}
    >
      <input
        className="w-64 max-w-[45vw] rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-slate-100 outline-none placeholder:text-slate-400 focus:border-blue-500/60"
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange?.(e.target.value)}
      />
      <button className="btn-ghost px-3 py-2 text-sm" type="submit">
        Ara
      </button>
    </form>
  );
}


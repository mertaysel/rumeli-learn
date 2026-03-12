export default function FilterPanel({
  categories,
  levels,
  filters,
  sort,
  onChangeFilters,
  onChangeSort,
  onReset,
}) {
  return (
    <div className="glass rounded-2xl p-4">
      <div className="text-lg font-extrabold">Filtreler</div>

      <label className="mt-4 block">
        <div className="mb-2 text-xs font-semibold text-slate-400">
          Kategori
        </div>
        <select
          className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm outline-none focus:border-blue-500/60"
          value={filters.category}
          onChange={(e) => onChangeFilters({ category: e.target.value })}
        >
          {categories.map((c) => (
            <option key={c} value={c} className="bg-slate-900">
              {c === "all" ? "Tümü" : c}
            </option>
          ))}
        </select>
      </label>

      <label className="mt-4 block">
        <div className="mb-2 text-xs font-semibold text-slate-400">Seviye</div>
        <select
          className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm outline-none focus:border-blue-500/60"
          value={filters.level}
          onChange={(e) => onChangeFilters({ level: e.target.value })}
        >
          {levels.map((l) => (
            <option key={l} value={l} className="bg-slate-900">
              {l === "all" ? "Tümü" : l}
            </option>
          ))}
        </select>
      </label>

      <label className="mt-4 block">
        <div className="mb-2 text-xs font-semibold text-slate-400">
          Sıralama
        </div>
        <select
          className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm outline-none focus:border-blue-500/60"
          value={sort}
          onChange={(e) => onChangeSort(e.target.value)}
        >
          <option value="none" className="bg-slate-900">
            Yok
          </option>
          <option value="price_asc" className="bg-slate-900">
            Fiyat (Artan)
          </option>
          <option value="price_desc" className="bg-slate-900">
            Fiyat (Azalan)
          </option>
          <option value="rating_desc" className="bg-slate-900">
            Puan (Azalan)
          </option>
        </select>
      </label>

      <button className="btn-ghost mt-5 w-full" onClick={onReset}>
        Filtreleri Sıfırla
      </button>
    </div>
  );
}

export default function Modal({ open, title, children, onClose }) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 grid place-items-center bg-black/60 p-4"
      onClick={onClose}
    >
      <div
        className="glass w-full max-w-lg rounded-2xl p-5 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-3">
          <h3 className="text-lg font-extrabold">{title}</h3>
          <button
            type="button"
            className="btn-ghost px-3 py-1"
            onClick={onClose}
            aria-label="Kapat"
          >
            ×
          </button>
        </div>
        <div className="pt-4 text-slate-200">{children}</div>
      </div>
    </div>
  );
}


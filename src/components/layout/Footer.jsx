export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-white/5">
      <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-5">
        <div>
          <div className="font-extrabold">RumeliLearn</div>
        </div>
        <div className="text-xs text-slate-400">© {new Date().getFullYear()}</div>
      </div>
    </footer>
  );
}


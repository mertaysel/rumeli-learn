import { useState } from "react";

export default function Curriculum({ curriculum }) {
  const [open, setOpen] = useState(-1);

  return (
    <div className="space-y-3">
      {curriculum.map((sec, idx) => {
        const isOpen = idx === open;
        return (
          <div key={sec.section} className="glass overflow-hidden rounded-2xl">
            <button
              type="button"
              className="flex w-full items-center justify-between px-4 py-3 text-left font-extrabold hover:bg-white/5"
              onClick={() => setOpen(isOpen ? -1 : idx)}
            >
              <span>{sec.section}</span>
              <span className="text-slate-400">{isOpen ? "−" : "+"}</span>
            </button>

            {isOpen && (
              <div className="border-t border-white/10 px-4 py-3">
                <ul className="list-disc pl-5 text-slate-300">
                  {sec.lessons.map((l) => (
                    <li key={l}>{l}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}


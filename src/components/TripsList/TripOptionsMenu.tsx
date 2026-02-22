import { useRef, useEffect, useState } from 'react';

interface TripOptionsMenuProps {
  onDelete: () => void;
}

export function TripOptionsMenu({ onDelete }: TripOptionsMenuProps) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  return (
    <div ref={ref} className="relative" onClick={(e) => e.stopPropagation()}>
      <button
        onClick={() => setOpen((v) => !v)}
        className="w-7 h-7 rounded-lg flex items-center justify-center text-stone-600 hover:text-stone-300 hover:bg-white/10 transition-all text-base leading-none"
        aria-label="Trip options"
      >
        ···
      </button>

      {open && (
        <div className="absolute top-full right-0 mt-1.5 w-36 bg-stone-900 border border-white/12 rounded-xl overflow-hidden shadow-2xl shadow-black/60 z-50">
          <button
            onClick={() => { setOpen(false); onDelete(); }}
            className="w-full flex items-center gap-2.5 px-4 py-2.5 text-sm text-red-400 hover:bg-red-500/10 transition-colors text-left"
          >
            <span>🗑️</span>
            Delete
          </button>
        </div>
      )}
    </div>
  );
}
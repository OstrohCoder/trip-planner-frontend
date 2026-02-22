import { useState, useRef, useEffect } from 'react';

type RegenerateScope = 'day' | 'trip';

interface RegenerateBarProps {
  prompt: string;
  onPromptChange: (value: string) => void;
  onRegenerate: (scope: RegenerateScope) => void;
  isLoading: boolean;
  isPreviewMode: boolean;
  onSave: () => void;
  onCancel: () => void;
  isSaving: boolean;
}

export function RegenerateBar({
  prompt,
  onPromptChange,
  onRegenerate,
  isLoading,
  isPreviewMode,
  onSave,
  onCancel,
  isSaving,
}: RegenerateBarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  // Close menu on outside click
  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  function handleSelect(scope: RegenerateScope) {
    setMenuOpen(false);
    onRegenerate(scope);
  }

  return (
    <div className="border-t border-white/10 pt-4 mt-2">
      {/* Preview mode action bar */}
      {isPreviewMode && (
        <div className="flex items-center gap-2 mb-3 px-1">
          <div className="flex items-center gap-1.5 text-amber-400/80 text-xs">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
            Preview mode — unsaved changes
          </div>
          <div className="flex gap-2 ml-auto">
            <button
              onClick={onCancel}
              disabled={isSaving}
              className="px-4 py-1.5 rounded-lg border border-white/15 text-stone-300 text-sm hover:bg-white/8 transition-colors disabled:opacity-40"
            >
              Cancel
            </button>
            <button
              onClick={onSave}
              disabled={isSaving}
              className="px-4 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-stone-900 text-sm font-semibold transition-colors disabled:opacity-50 flex items-center gap-2"
            >
              {isSaving ? (
                <>
                  <span className="w-3.5 h-3.5 border-2 border-stone-900/40 border-t-stone-900 rounded-full animate-spin" />
                  Saving…
                </>
              ) : (
                'Save changes'
              )}
            </button>
          </div>
        </div>
      )}

      {/* Prompt input + regenerate */}
      <div className="flex gap-2 items-end">
        <textarea
          value={prompt}
          onChange={(e) => onPromptChange(e.target.value)}
          placeholder="Describe changes or give instructions… e.g. 'Add a local breakfast spot in the morning'"
          rows={2}
          className="flex-1 resize-none bg-white/5 border border-white/12 rounded-xl px-4 py-3 text-sm text-stone-200 placeholder:text-stone-600 focus:outline-none focus:border-amber-500/40 focus:bg-white/8 transition-all scrollbar-none"
          style={{ scrollbarWidth: 'none' }}
        />

        {/* Split button */}
        <div className="relative flex-shrink-0" ref={menuRef}>
          <div className="flex rounded-xl overflow-hidden border border-amber-500/40">
            {/* Main action — requires menu selection */}
            <button
              onClick={() => setMenuOpen((v) => !v)}
              disabled={isLoading || !prompt.trim()}
              className="flex items-center gap-2 px-4 py-2.5 bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 text-sm font-medium transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <>
                  <span className="w-3.5 h-3.5 border-2 border-amber-400/40 border-t-amber-400 rounded-full animate-spin" />
                  Generating…
                </>
              ) : (
                <>
                  <span>✦</span>
                  Regenerate
                </>
              )}
            </button>

            {/* Chevron toggle */}
            <button
              onClick={() => setMenuOpen((v) => !v)}
              disabled={isLoading}
              className="px-2.5 py-2.5 bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border-l border-amber-500/30 transition-colors disabled:opacity-40"
              aria-label="Choose scope"
            >
              <svg
                width="12"
                height="12"
                viewBox="0 0 12 12"
                fill="none"
                className={`transition-transform ${menuOpen ? 'rotate-180' : ''}`}
              >
                <path d="M2 4l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>

          {/* Dropdown menu */}
          {menuOpen && (
            <div className="absolute bottom-full right-0 mb-2 w-44 bg-stone-900 border border-white/15 rounded-xl overflow-hidden shadow-2xl shadow-black/60 z-50">
              <button
                onClick={() => handleSelect('day')}
                className="w-full flex items-center gap-2.5 px-4 py-3 text-sm text-stone-300 hover:bg-white/8 hover:text-stone-100 transition-colors text-left"
              >
                <span>📅</span>
                <div>
                  <div className="font-medium">This day</div>
                  <div className="text-xs text-stone-600">Regenerate current day only</div>
                </div>
              </button>
              <div className="h-px bg-white/8 mx-3" />
              <button
                onClick={() => handleSelect('trip')}
                className="w-full flex items-center gap-2.5 px-4 py-3 text-sm text-stone-300 hover:bg-white/8 hover:text-stone-100 transition-colors text-left"
              >
                <span>🗺️</span>
                <div>
                  <div className="font-medium">Entire trip</div>
                  <div className="text-xs text-stone-600">Regenerate all days</div>
                </div>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
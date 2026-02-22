import type { TripDayDto } from '../../types';

interface DaySliderProps {
  days: TripDayDto[];
  selectedIndex: number;
  onSelect: (index: number) => void;
  isPreviewMode: boolean;
}

function formatDayLabel(date: string, index: number): { short: string; full: string } {
  const d = new Date(date);
  const short = d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  return { short, full: `Day ${index + 1}` };
}

export function DaySlider({ days, selectedIndex, onSelect, isPreviewMode }: DaySliderProps) {
  return (
    <div className="relative">
      {isPreviewMode && (
        <div className="absolute -top-1 left-0 right-0 h-0.5 bg-amber-400/60 rounded-full" />
      )}
      <div
        className="flex gap-2 overflow-x-auto pb-1 scrollbar-none"
        style={{ scrollbarWidth: 'none' }}
      >
        {days.map((day, i) => {
          const { short, full } = formatDayLabel(day.date, i);
          const isActive = i === selectedIndex;
          return (
            <button
              key={day.id}
              onClick={() => onSelect(i)}
              className={[
                'flex-shrink-0 flex flex-col items-center px-4 py-2.5 rounded-xl border transition-all duration-200',
                'min-w-[72px] text-center group',
                isActive
                  ? 'bg-amber-500/20 border-amber-500/60 text-amber-300'
                  : 'bg-white/5 border-white/10 text-stone-400 hover:border-white/25 hover:text-stone-200',
              ].join(' ')}
            >
              <span className="text-[10px] uppercase tracking-widest font-medium opacity-70">
                {full}
              </span>
              <span className="text-sm font-semibold mt-0.5">{short}</span>
              {isActive && (
                <span className="mt-1 w-1 h-1 rounded-full bg-amber-400" />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
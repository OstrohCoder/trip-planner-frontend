export interface TripDayDraft {
  date: string;       // "YYYY-MM-DD"
  startTime: string;  // "HH:mm"
  endTime: string;    // "HH:mm"
}

interface DayRowProps {
  day: TripDayDraft;
  index: number;
  onChange: (index: number, field: keyof TripDayDraft, value: string) => void;
  onRemove: (index: number) => void;
}

function formatDateLabel(date: string): string {
  if (!date) return '';
  const d = new Date(date + 'T00:00:00');
  return d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
}

function DayRow({ day, index, onChange, onRemove }: DayRowProps) {
  const isTimeInvalid = day.startTime && day.endTime && day.startTime >= day.endTime;

  return (
    <div className="group flex flex-col gap-2 p-3.5 rounded-xl bg-white/[0.04] border border-white/10 hover:border-white/18 transition-all">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-xs text-stone-600 font-mono w-6 text-right flex-shrink-0">
            {index + 1}
          </span>
          <span className="text-sm font-medium text-stone-300">
            {formatDateLabel(day.date)}
          </span>
        </div>
        <button
          onClick={() => onRemove(index)}
          className="opacity-0 group-hover:opacity-100 transition-opacity w-6 h-6 rounded-lg flex items-center justify-center text-stone-600 hover:text-red-400 hover:bg-red-400/10 text-xs"
          aria-label="Remove day"
        >
          ✕
        </button>
      </div>

      <div className="grid grid-cols-2 gap-2 pl-8">
        <div className="flex flex-col gap-1">
          <label className="text-[10px] uppercase tracking-widest text-stone-600">Start</label>
          <input
            type="time"
            value={day.startTime}
            onChange={(e) => onChange(index, 'startTime', e.target.value)}
            className={[
              'bg-white/5 border rounded-lg px-3 py-2 text-stone-200 text-xs focus:outline-none focus:bg-white/8 transition-all [color-scheme:dark]',
              isTimeInvalid ? 'border-red-500/40' : 'border-white/10 focus:border-amber-500/40',
            ].join(' ')}
          />
        </div>
        <div className="flex flex-col gap-1">
          <label className="text-[10px] uppercase tracking-widest text-stone-600">End</label>
          <input
            type="time"
            value={day.endTime}
            onChange={(e) => onChange(index, 'endTime', e.target.value)}
            className={[
              'bg-white/5 border rounded-lg px-3 py-2 text-stone-200 text-xs focus:outline-none focus:bg-white/8 transition-all [color-scheme:dark]',
              isTimeInvalid ? 'border-red-500/40' : 'border-white/10 focus:border-amber-500/40',
            ].join(' ')}
          />
        </div>
      </div>

      {isTimeInvalid && (
        <p className="text-[10px] text-red-400/70 pl-8">End must be after start</p>
      )}
    </div>
  );
}

interface DaysListProps {
  days: TripDayDraft[];
  onDayChange: (index: number, field: keyof TripDayDraft, value: string) => void;
  onRemoveDay: (index: number) => void;
}

export function DaysList({ days, onDayChange, onRemoveDay }: DaysListProps) {
  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center gap-2 mb-3">
        <span className="text-base">📅</span>
        <h3 className="text-xs uppercase tracking-widest text-stone-500 font-medium">
          Trip Days
        </h3>
        {days.length > 0 && (
          <span className="ml-auto text-xs text-stone-600 bg-white/5 px-2 py-0.5 rounded-full">
            {days.length} {days.length === 1 ? 'day' : 'days'}
          </span>
        )}
      </div>

      {days.length === 0 ? (
        <div className="flex-1 flex flex-col items-center justify-center text-center py-10 border border-dashed border-white/10 rounded-xl">
          <span className="text-3xl opacity-20 mb-3">🗓️</span>
          <p className="text-stone-600 text-sm">No days added yet</p>
          <p className="text-stone-700 text-xs mt-1">Fill in the form and click Add Days</p>
        </div>
      ) : (
        <div
          className="flex-1 overflow-y-auto flex flex-col gap-2 pr-1"
          style={{ scrollbarWidth: 'thin', scrollbarColor: 'rgba(255,255,255,0.08) transparent' }}
        >
          {days.map((day, i) => (
            <DayRow
              key={`${day.date}-${i}`}
              day={day}
              index={i}
              onChange={onDayChange}
              onRemove={onRemoveDay}
            />
          ))}
        </div>
      )}
    </div>
  );
}
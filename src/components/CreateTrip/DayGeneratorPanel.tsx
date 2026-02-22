interface DayGeneratorPanelProps {
  startDate: string;
  dayCount: string;
  startTime: string;
  endTime: string;
  onStartDateChange: (v: string) => void;
  onDayCountChange: (v: string) => void;
  onStartTimeChange: (v: string) => void;
  onEndTimeChange: (v: string) => void;
  onAddDays: () => void;
}

function InputLabel({ children }: { children: React.ReactNode }) {
  return (
    <label className="text-xs uppercase tracking-widest text-stone-500 font-medium block mb-1.5">
      {children}
    </label>
  );
}

function FieldInput({ ...props }: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      {...props}
      className="w-full bg-white/5 border border-white/12 rounded-xl px-4 py-3 text-stone-100 text-sm placeholder:text-stone-600 focus:outline-none focus:border-amber-500/50 focus:bg-white/8 transition-all [color-scheme:dark]"
    />
  );
}

export function DayGeneratorPanel({
  startDate,
  dayCount,
  startTime,
  endTime,
  onStartDateChange,
  onDayCountChange,
  onStartTimeChange,
  onEndTimeChange,
  onAddDays,
}: DayGeneratorPanelProps) {
  const isValid =
    !!startDate &&
    parseInt(dayCount, 10) > 0 &&
    !!startTime &&
    !!endTime &&
    startTime < endTime;

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-1.5">
        <InputLabel>Beginning Date</InputLabel>
        <FieldInput
          type="date"
          value={startDate}
          onChange={(e) => onStartDateChange(e.target.value)}
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <InputLabel>Number of Days</InputLabel>
        <FieldInput
          type="number"
          min={1}
          max={60}
          value={dayCount}
          onChange={(e) => onDayCountChange(e.target.value)}
          placeholder="e.g. 7"
          className="w-full bg-white/5 border border-white/12 rounded-xl px-4 py-3 text-stone-100 text-sm placeholder:text-stone-600 focus:outline-none focus:border-amber-500/50 focus:bg-white/8 transition-all [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
        />
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="flex flex-col gap-1.5">
          <InputLabel>Day starts at</InputLabel>
          <FieldInput
            type="time"
            value={startTime}
            onChange={(e) => onStartTimeChange(e.target.value)}
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <InputLabel>Day ends at</InputLabel>
          <FieldInput
            type="time"
            value={endTime}
            onChange={(e) => onEndTimeChange(e.target.value)}
          />
        </div>
      </div>

      {startTime && endTime && startTime >= endTime && (
        <p className="text-xs text-red-400/80">End time must be after start time.</p>
      )}

      <button
        onClick={onAddDays}
        disabled={!isValid}
        className="w-full py-3 rounded-xl border border-amber-500/40 bg-amber-500/10 hover:bg-amber-500/20 text-amber-300 text-sm font-medium transition-all disabled:opacity-30 disabled:cursor-not-allowed flex items-center justify-center gap-2"
      >
        <span>＋</span>
        Add Days
      </button>
    </div>
  );
}
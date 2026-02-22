interface DestinationBudgetFieldsProps {
  destination: string;
  budget: string;
  onDestinationChange: (v: string) => void;
  onBudgetChange: (v: string) => void;
}

export function DestinationBudgetFields({
  destination,
  budget,
  onDestinationChange,
  onBudgetChange,
}: DestinationBudgetFieldsProps) {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-1.5">
        <label className="text-xs uppercase tracking-widest text-stone-500 font-medium">
          Destination <span className="text-amber-500">*</span>
        </label>
        <div className="relative">
          <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-500 text-base pointer-events-none">
            📍
          </span>
          <input
            type="text"
            value={destination}
            onChange={(e) => onDestinationChange(e.target.value)}
            placeholder="e.g. Tokyo, Japan"
            className="w-full bg-white/5 border border-white/12 rounded-xl pl-10 pr-4 py-3 text-stone-100 text-sm placeholder:text-stone-600 focus:outline-none focus:border-amber-500/50 focus:bg-white/8 transition-all"
          />
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <label className="text-xs uppercase tracking-widest text-stone-500 font-medium">
          Budget <span className="text-amber-500">*</span>
        </label>
        <div className="relative">
          <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-400 text-sm pointer-events-none font-medium">
            $
          </span>
          <input
            type="number"
            min={0}
            value={budget}
            onChange={(e) => onBudgetChange(e.target.value)}
            placeholder="2000"
            className="w-full bg-white/5 border border-white/12 rounded-xl pl-8 pr-4 py-3 text-stone-100 text-sm placeholder:text-stone-600 focus:outline-none focus:border-amber-500/50 focus:bg-white/8 transition-all [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
          />
        </div>
      </div>
    </div>
  );
}
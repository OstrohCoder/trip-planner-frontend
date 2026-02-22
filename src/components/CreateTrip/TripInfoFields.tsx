interface TripInfoFieldsProps {
  title: string;
  interests: string;
  onTitleChange: (v: string) => void;
  onInterestsChange: (v: string) => void;
}

export function TripInfoFields({
  title,
  interests,
  onTitleChange,
  onInterestsChange,
}: TripInfoFieldsProps) {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-1.5">
        <label className="text-xs uppercase tracking-widest text-stone-500 font-medium">
          Trip Name <span className="text-amber-500">*</span>
        </label>
        <input
          type="text"
          value={title}
          onChange={(e) => onTitleChange(e.target.value)}
          placeholder="e.g. Summer in Kyoto"
          className="bg-white/5 border border-white/12 rounded-xl px-4 py-3 text-stone-100 text-base placeholder:text-stone-600 focus:outline-none focus:border-amber-500/50 focus:bg-white/8 transition-all"
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <label className="text-xs uppercase tracking-widest text-stone-500 font-medium">
          Interests
          <span className="ml-2 normal-case tracking-normal text-stone-600 font-normal">
            optional
          </span>
        </label>
        <input
          type="text"
          value={interests}
          onChange={(e) => onInterestsChange(e.target.value)}
          placeholder="e.g. temples, street food, hiking, local markets"
          className="bg-white/5 border border-white/12 rounded-xl px-4 py-3 text-stone-100 text-sm placeholder:text-stone-600 focus:outline-none focus:border-amber-500/50 focus:bg-white/8 transition-all"
        />
      </div>
    </div>
  );
}
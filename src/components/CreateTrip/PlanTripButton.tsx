interface PlanTripButtonProps {
  isLoading: boolean;
  isDisabled: boolean;
  onClick: () => void;
}

export function PlanTripButton({ isLoading, isDisabled, onClick }: PlanTripButtonProps) {
  return (
    <button
      onClick={onClick}
      disabled={isDisabled || isLoading}
      className="w-full py-4 rounded-2xl bg-amber-500 hover:bg-amber-400 disabled:bg-stone-800 disabled:text-stone-600 text-stone-950 font-bold text-base tracking-wide transition-all duration-200 flex items-center justify-center gap-3 shadow-lg shadow-amber-900/30 disabled:shadow-none"
    >
      {isLoading ? (
        <>
          <span className="w-5 h-5 border-2 border-stone-900/30 border-t-stone-900 rounded-full animate-spin" />
          Planning your trip…
        </>
      ) : (
        <>
          <span className="text-xl">✈️</span>
          Plan My Trip
        </>
      )}
    </button>
  );
}
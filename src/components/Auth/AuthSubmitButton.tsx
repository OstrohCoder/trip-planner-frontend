interface AuthSubmitButtonProps {
  label: string;
  isLoading: boolean;
  loadingLabel?: string;
}

export function AuthSubmitButton({
  label,
  isLoading,
  loadingLabel = 'Please wait…',
}: AuthSubmitButtonProps) {
  return (
    <button
      type="submit"
      disabled={isLoading}
      className="w-full py-3 rounded-xl bg-amber-500 hover:bg-amber-400 disabled:opacity-50 disabled:cursor-not-allowed text-stone-950 font-bold text-sm tracking-wide transition-all duration-200 flex items-center justify-center gap-2 shadow-lg shadow-amber-900/25"
    >
      {isLoading ? (
        <>
          <span className="w-4 h-4 border-2 border-stone-900/30 border-t-stone-900 rounded-full animate-spin" />
          {loadingLabel}
        </>
      ) : (
        label
      )}
    </button>
  );
}
interface AuthFieldProps {
  label: string;
  type: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  autoComplete?: string;
  error?: string;
}

export function AuthField({
  label,
  type,
  value,
  onChange,
  placeholder,
  autoComplete,
  error,
}: AuthFieldProps) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-xs uppercase tracking-widest text-stone-500 font-medium">
        {label}
      </label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        autoComplete={autoComplete}
        className={[
          'w-full bg-white/5 border rounded-xl px-4 py-3 text-stone-100 text-sm',
          'placeholder:text-stone-600 focus:outline-none focus:bg-white/8 transition-all',
          error
            ? 'border-red-500/50 focus:border-red-500/70'
            : 'border-white/12 focus:border-amber-500/50',
        ].join(' ')}
      />
      {error && (
        <p className="text-xs text-red-400/80">{error}</p>
      )}
    </div>
  );
}
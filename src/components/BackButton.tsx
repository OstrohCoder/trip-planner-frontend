import { useNavigate } from 'react-router-dom';

interface BackButtonProps {
  to: string;
  label?: string;
}

export function BackButton({ to, label = 'All trips' }: BackButtonProps) {
  const navigate = useNavigate();
  return (
    <button
      onClick={() => navigate(to)}
      className="flex items-center gap-1.5 text-stone-500 hover:text-stone-300 text-sm transition-colors mb-2"
    >
      ← {label}
    </button>
  );
}
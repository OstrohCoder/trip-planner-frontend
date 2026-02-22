import { useNavigate } from 'react-router-dom';

export function TripsPageHeader() {
  const navigate = useNavigate();

  return (
    <div className="flex items-start sm:items-center justify-between gap-3">
      <div>
        <h1 className="text-xl sm:text-2xl font-bold text-stone-100 tracking-tight">My Trips</h1>
        <p className="text-stone-500 text-sm mt-1">Your travel history and upcoming adventures.</p>
      </div>

      <button
        onClick={() => navigate('/trips/new')}
        className="flex-shrink-0 flex items-center gap-2 px-4 sm:px-5 py-2 sm:py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-stone-950 font-semibold text-sm transition-all shadow-lg shadow-amber-900/30"
      >
        <span>＋</span>
        <span className="hidden sm:inline">New Trip</span>
      </button>
    </div>
  );
}
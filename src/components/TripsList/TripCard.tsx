import { useState } from 'react';
import type { TripDto } from '../../types';
import { TripOptionsMenu } from './TripOptionsMenu';
import { DeleteTripDialog } from './DeleteTripDialog';

interface TripCardProps {
  trip: TripDto;
  isPast: boolean;
  onClick: (tripId: string) => void;
  onDelete: (tripId: string) => void;
  isDeleting?: boolean;
}

function formatDate(dateStr: string): string {
  const d = new Date(dateStr + 'T00:00:00');
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

function getTripDateRange(trip: TripDto): { first: string; last: string } | null {
  const days = trip.tripDays;
  if (!days || days.length === 0) return null;
  const sorted = [...days].sort((a, b) => a.date.localeCompare(b.date));
  return { first: sorted[0].date, last: sorted[sorted.length - 1].date };
}

export function TripCard({ trip, isPast, onClick, onDelete, isDeleting = false }: TripCardProps) {
  const [showDialog, setShowDialog] = useState(false);
  const range = getTripDateRange(trip);

  return (
    <> 
      <button
        onClick={() => onClick(trip.id)}
        className={[
          'group w-full text-left p-4 sm:p-5 rounded-2xl border transition-all duration-200',
          'hover:scale-[1.02] hover:shadow-xl active:scale-[0.99]',
          isPast
            ? 'bg-white/[0.03] border-white/8 hover:border-white/18 hover:shadow-black/40'
            : 'bg-amber-500/5 border-amber-500/15 hover:border-amber-500/35 hover:shadow-amber-900/20',
        ].join(' ')}
      >
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0 flex-1">
            <h3 className="font-semibold text-stone-100 text-base leading-snug truncate group-hover:text-white transition-colors">
              {trip.title}
            </h3>

            {range && (
              <p className="text-stone-500 text-sm mt-1">
                {formatDate(range.first)}
                <span className="mx-1.5 text-stone-700">–</span>
                {formatDate(range.last)}
              </p>
            )}
          </div>

          <div className="flex-shrink-0 mt-0.5">
            <TripOptionsMenu onDelete={() => setShowDialog(true)} />
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 mt-3 sm:mt-3.5 text-xs text-stone-500">
          <span className="flex items-center gap-1.5">
            <span>📍</span>
            {trip.destination}
          </span>
          <span className="text-stone-700">·</span>
          <span className="flex items-center gap-1">
            <span>💰</span>
            ${trip.budget.toLocaleString()}
          </span>
          {trip.tripDays && (
            <>
              <span className="text-stone-700">·</span>
              <span>
                {trip.tripDays.length} {trip.tripDays.length === 1 ? 'day' : 'days'}
              </span>
            </>
          )}
        </div>
      </button>
      {showDialog && (
        <DeleteTripDialog
          tripTitle={trip.title}
          isDeleting={isDeleting}
          onConfirm={() => onDelete(trip.id)}
          onCancel={() => setShowDialog(false)}
        />
      )}
    </>
  );
}
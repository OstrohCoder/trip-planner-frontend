import { TripCard } from './TripCard';
import type { TripDto } from '../../types';

interface TripsSectionProps {
  title: string;
  trips: TripDto[];
  isPast: boolean;
  emptyMessage: string;
  onTripClick: (tripId: string) => void;
  onTripDelete: (tripId: string) => void;
  deletingTripId: string | null;
}

export function TripsSection({
  title,
  trips,
  isPast,
  emptyMessage,
  onTripClick,
  onTripDelete,
  deletingTripId,
}: TripsSectionProps) {
  return (
    <section className="flex flex-col gap-4">
      {/* Section header */}
      <div className="flex items-center gap-3">
        <h2 className="text-xs uppercase tracking-widest text-stone-500 font-medium">
          {title}
        </h2>
        {trips.length > 0 && (
          <span className="text-xs text-stone-600 bg-white/5 border border-white/8 px-2 py-0.5 rounded-full">
            {trips.length}
          </span>
        )}
        <div className="flex-1 h-px bg-white/6" />
      </div>

      {/* Content */}
      {trips.length === 0 ? (
        <div className="flex items-center justify-center py-8 rounded-2xl border border-dashed border-white/8">
          <p className="text-stone-600 text-sm">{emptyMessage}</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {trips.map((trip) => (
            <TripCard
              key={trip.id}
              trip={trip}
              isPast={isPast}
              onClick={onTripClick}
              onDelete={onTripDelete}
              isDeleting={deletingTripId === trip.id}
            />
          ))}
        </div>
      )}
    </section>
  );
}
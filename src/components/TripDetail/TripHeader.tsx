import type { TripDto } from '../../types';

interface TripHeaderProps {
  trip: TripDto;
  isPreviewMode: boolean;
}

export function TripHeader({ trip, isPreviewMode }: TripHeaderProps) {
  return (
    <div className="flex items-start justify-between gap-4">
      <div>
        <div className="flex items-center gap-3">
          <h1 className="text-2xl font-bold text-stone-100 tracking-tight">
            {trip.title}
          </h1>
          {isPreviewMode && (
            <span className="text-xs px-2.5 py-0.5 rounded-full border border-amber-500/40 text-amber-400 bg-amber-500/10 font-medium">
              Preview
            </span>
          )}
        </div>
        <div className="flex items-center gap-3 mt-1.5 text-sm text-stone-500">
          <span className="flex items-center gap-1.5">
            <span>📍</span>
            {trip.destination}
          </span>
          <span className="text-stone-700">·</span>
          <span className="flex items-center gap-1.5">
            <span>💰</span>
            ${trip.budget.toLocaleString()}
          </span>
          {trip.tripDays && (
            <>
              <span className="text-stone-700">·</span>
              <span>{trip.tripDays.length} days</span>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
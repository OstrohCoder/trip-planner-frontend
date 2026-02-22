import type { PlaceDto } from '../../types';
import { PlaceType, TRANSPORT_ICON, TRANSPORT_LABEL } from '../../types';

interface PlacesListProps {
  places: PlaceDto[];
  selectedPlaceId: string | null;
  onSelectPlace: (place: PlaceDto) => void;
}

function formatTime(time: string): string {
  const [h, m] = time.split(':');
  const hour = parseInt(h, 10);
  const ampm = hour >= 12 ? 'PM' : 'AM';
  const display = hour % 12 || 12;
  return `${display}:${m} ${ampm}`;
}

function formatDuration(minutes: number): string {
  if (minutes < 60) return `${minutes}m`;
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return m > 0 ? `${h}h ${m}m` : `${h}h`;
}

const PLACE_TYPE_ICON: Record<number, string> = {
  [PlaceType.Food]: '🍽️',
  [PlaceType.Activity]: '🎯',
  [PlaceType.Accommodation]: '🏨',
};

export function PlacesList({ places, selectedPlaceId, onSelectPlace }: PlacesListProps) {
  
  const activityPlaces = places
    .filter((p) => p.placeType !== PlaceType.Accommodation)
    .sort((a, b) => a.startTime.localeCompare(b.startTime));

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center gap-2 mb-3">
        <span className="text-lg">📍</span>
        <h3 className="text-xs uppercase tracking-widest text-stone-400 font-medium">
          Places
        </h3>
        {activityPlaces.length > 0 && (
          <span className="ml-auto text-xs text-stone-600 bg-white/5 px-2 py-0.5 rounded-full">
            {activityPlaces.length}
          </span>
        )}
      </div>

      {activityPlaces.length === 0 ? (
        <div className="flex-1 flex flex-col items-center justify-center text-center py-8">
          <div className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center mb-3">
            <span className="text-xl opacity-40">🗺️</span>
          </div>
          <p className="text-stone-500 text-sm">No places scheduled</p>
        </div>
      ) : (
        <div className="flex-1 overflow-y-auto flex flex-col gap-2 pr-1 scrollbar-thin scrollbar-thumb-white/10">
          {activityPlaces.map((place, idx) => {
            const isSelected = place.id === selectedPlaceId;
            const showTransport = idx > 0 && place.transportDurationMinutes > 0;

            return (
              <div key={place.id}>
                {/* Transport connector */}
                {showTransport && (
                  <div className="flex items-center gap-2 py-1.5 pl-3">
                    <div className="flex flex-col items-center">
                      <div className="w-px h-3 bg-white/10" />
                    </div>
                    <div className="flex items-center gap-1.5 text-xs text-stone-600 bg-white/3 border border-white/8 rounded-lg px-2.5 py-1">
                      <span>{TRANSPORT_ICON[place.transportType]}</span>
                      <span>{TRANSPORT_LABEL[place.transportType]}</span>
                      <span className="text-stone-700">·</span>
                      <span>{formatDuration(place.transportDurationMinutes)}</span>
                    </div>
                  </div>
                )}

                {/* Place card */}
                <button
                  onClick={() => onSelectPlace(place)}
                  className={[
                    'w-full text-left p-3.5 rounded-xl border transition-all duration-200',
                    isSelected
                      ? 'bg-amber-500/15 border-amber-500/40 shadow-lg shadow-amber-900/20'
                      : 'bg-white/5 border-white/10 hover:border-white/20 hover:bg-white/8',
                  ].join(' ')}
                >
                  <div className="flex items-start gap-2.5">
                    <span className="text-base mt-0.5 flex-shrink-0">
                      {PLACE_TYPE_ICON[place.placeType]}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-medium text-stone-200 text-sm truncate">
                          {place.name}
                        </span>
                        <span className="flex-shrink-0 text-xs text-stone-500 font-mono">
                          {formatTime(place.startTime)}
                          <span className="text-stone-700 mx-1">–</span>
                          {formatTime(place.endTime)}
                        </span>
                      </div>
                      <div className="text-stone-500 text-xs mt-0.5 truncate">
                        {place.address}
                      </div>
                    </div>
                  </div>
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
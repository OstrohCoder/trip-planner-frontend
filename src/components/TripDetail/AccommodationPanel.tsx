import type { PlaceDto } from '../../types';
import { PlaceType } from '../../types';

interface AccommodationPanelProps {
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

export function AccommodationPanel({ places, selectedPlaceId, onSelectPlace }: AccommodationPanelProps) {
  const accommodations = places.filter((p) => p.placeType === PlaceType.Accommodation);

  return (
    <div className="flex flex-col gap-3 h-full">
      <div className="flex items-center gap-2 mb-1">
        <span className="text-lg">🏨</span>
        <h3 className="text-xs uppercase tracking-widest text-stone-400 font-medium">
          Accommodation
        </h3>
      </div>

      {accommodations.length === 0 ? (
        <div className="flex-1 flex flex-col items-center justify-center text-center px-4 py-8">
          <div className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center mb-3">
            <span className="text-xl opacity-40">🏨</span>
          </div>
          <p className="text-stone-500 text-sm">No accommodation</p>
          <p className="text-stone-600 text-xs mt-1">for this day</p>
        </div>
      ) : (
        <div className="flex flex-col gap-2">
          {accommodations.map((place) => {
            const isSelected = place.id === selectedPlaceId;
            return (
              <button
                key={place.id}
                onClick={() => onSelectPlace(place)}
                className={[
                  'w-full text-left p-3.5 rounded-xl border transition-all duration-200',
                  isSelected
                    ? 'bg-amber-500/15 border-amber-500/40 shadow-lg shadow-amber-900/20'
                    : 'bg-white/5 border-white/10 hover:border-white/20 hover:bg-white/8',
                ].join(' ')}
              >
                <div className="font-medium text-stone-200 text-sm leading-snug">
                  {place.name}
                </div>
                <div className="text-stone-500 text-xs mt-1 truncate">{place.address}</div>
                <div className="flex gap-3 mt-2.5 text-xs text-stone-400">
                  <span>
                    Check-in{' '}
                    <span className="text-stone-300">{formatTime(place.startTime)}</span>
                  </span>
                  <span>·</span>
                  <span>
                    Out{' '}
                    <span className="text-stone-300">{formatTime(place.endTime)}</span>
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
import { useEffect, useRef } from 'react';
import type { PlaceDto } from '../../types';

interface MapPanelProps {
  places: PlaceDto[];
  selectedPlace: PlaceDto | null;
}

/**
 * Embeds an OpenStreetMap iframe centered on the selected place.
 * Falls back to showing all places on initial load (first place or center of bounds).
 * No API key required.
 */
export function MapPanel({ places, selectedPlace }: MapPanelProps) {
  const iframeRef = useRef<HTMLIFrameElement>(null);

  const target = selectedPlace ?? places[0] ?? null;

  const mapUrl = target
    ? `https://www.openstreetmap.org/export/embed.html?bbox=${target.lng - 0.01},${target.lat - 0.01},${target.lng + 0.01},${target.lat + 0.01}&layer=mapnik&marker=${target.lat},${target.lng}`
    : 'https://www.openstreetmap.org/export/embed.html?bbox=-180,-85,180,85&layer=mapnik';

  // Re-render iframe when target changes by updating src
  useEffect(() => {
    if (iframeRef.current) {
      iframeRef.current.src = mapUrl;
    }
  }, [mapUrl]);

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center gap-2 mb-3">
        <span className="text-lg">🗺️</span>
        <h3 className="text-xs uppercase tracking-widest text-stone-400 font-medium">Map</h3>
        {selectedPlace && (
          <span className="ml-auto text-xs text-stone-500 truncate max-w-[140px]">
            {selectedPlace.name}
          </span>
        )}
      </div>

      <div className="flex-1 rounded-xl overflow-hidden border border-white/10 relative min-h-0">
        {places.length === 0 ? (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-white/3">
            <span className="text-3xl opacity-30">🌍</span>
            <p className="text-stone-600 text-sm mt-2">No locations</p>
          </div>
        ) : (
          <>
            <iframe
              ref={iframeRef}
              src={mapUrl}
              className="w-full h-full border-0"
              title="Location map"
              loading="lazy"
            />
            {/* Overlay hint */}
            {!selectedPlace && (
              <div className="absolute bottom-3 left-1/2 -translate-x-1/2 pointer-events-none">
                <div className="bg-black/70 backdrop-blur-sm text-stone-400 text-xs px-3 py-1.5 rounded-full border border-white/10">
                  Click a place to focus
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
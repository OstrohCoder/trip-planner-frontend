import { useState, useCallback } from 'react';
import { useParams } from 'react-router-dom';

import type {
  PlaceDto,
  TripDto,
  TripDayDto,
  PreviewUpdateTripDto,
  PreviewUpdateTripDayDto,
  UpdateTripDto,
  UpdateTripDayDto,
} from '../types';

import { TripHeader, DaySlider, AccommodationPanel, PlacesList, MapPanel, RegenerateBar } from '../components/TripDetail';
import { useTrip, usePreviewTrip, useUpdateTrip, usePreviewTripDay, useUpdateTripDay } from '../hooks';
import { BackButton } from '@/components/BackButton';

type PreviewState =
  | { active: false }
  | { active: true; scope: 'trip'; previewTrip: TripDto; originalTrip: TripDto }
  | { active: true; scope: 'day';  previewDay: TripDayDto; originalDay: TripDayDto; dayIndex: number };

export default function TripDetailPage() {
  const { tripId } = useParams<{ tripId: string }>();

  // ─── Server state ──────────────────────────────────────────────────────────
  const { data: trip, isLoading, error } = useTrip(tripId!);

  // ─── Local UI state ────────────────────────────────────────────────────────
  const [selectedDayIndex, setSelectedDayIndex] = useState(0);
  const [selectedPlace, setSelectedPlace]       = useState<PlaceDto | null>(null);
  const [prompt, setPrompt]                     = useState('');
  const [preview, setPreview]                   = useState<PreviewState>({ active: false });

  // ─── Mutations ─────────────────────────────────────────────────────────────
  const previewTripMut = usePreviewTrip();
  const updateTripMut  = useUpdateTrip();
  const previewDayMut  = usePreviewTripDay();
  const updateDayMut   = useUpdateTripDay(tripId);

  const isLoadingPreview = previewTripMut.isPending || previewDayMut.isPending;
  const isSaving         = updateTripMut.isPending  || updateDayMut.isPending;

  // ─── Derived display data (swap with preview when active) ──────────────────
  const displayTrip: TripDto | undefined = (() => {
    if (!trip) return undefined;
    if (preview.active && preview.scope === 'trip') return preview.previewTrip;
    if (preview.active && preview.scope === 'day') {
      const days = trip.tripDays?.map((d, i) =>
        i === preview.dayIndex ? preview.previewDay : d
      ) ?? null;
      return { ...trip, tripDays: days };
    }
    return trip;
  })();

  const days = [...(displayTrip?.tripDays ?? [])].sort((a, b) => a.date.localeCompare(b.date));
  const safeIndex = Math.min(selectedDayIndex, Math.max(0, days.length - 1));
  const activeDay = days[safeIndex] ?? null;
  const places    = activeDay?.places ?? [];

  // ─── Regenerate handler ────────────────────────────────────────────────────
  const handleRegenerate = useCallback(async (scope: 'day' | 'trip') => {
    if (!trip || !prompt.trim()) return;

    if (scope === 'trip') {
      const payload: PreviewUpdateTripDto = {
        id:               trip.id,
        title:            trip.title,
        destination:      trip.destination,
        budget:           trip.budget,
        interests:        trip.interests ?? undefined,
        clarifyingPrompt: prompt,
        tripDays: (trip.tripDays ?? []).map((d) => ({
          date:   d.date,
          places: (d.places ?? []).map((p) => ({
            placeType: p.placeType,
            name: p.name,
            address: p.address,
            lat: p.lat,
            lng: p.lng,
            startTime: p.startTime,
            endTime: p.endTime,
            transportType: p.transportType,
            transportDurationMinutes: p.transportDurationMinutes,
          })),
        })),
      };
      const previewTrip = await previewTripMut.mutateAsync(payload);
      setPreview({ active: true, scope: 'trip', previewTrip, originalTrip: trip });
      setSelectedDayIndex(0);

    } else {
      const day = trip.tripDays?.[safeIndex];
      if (!day) return;
      const payload: PreviewUpdateTripDayDto = {
        id:               day.id,
        date:             day.date,
        clarifyingPrompt: prompt,
        places: (day.places ?? []).map((p) => ({
          placeType: p.placeType,
          name: p.name,
          address: p.address,
          lat: p.lat,
          lng: p.lng,
          startTime: p.startTime,
          endTime: p.endTime,
          transportType: p.transportType,
          transportDurationMinutes: p.transportDurationMinutes,
        })),
      };
      const previewDay = await previewDayMut.mutateAsync(payload);
      setPreview({ active: true, scope: 'day', previewDay, originalDay: day, dayIndex: safeIndex });
    }

    setSelectedPlace(null);
  }, [trip, prompt, safeIndex, previewTripMut, previewDayMut]);

  // ─── Save handler ──────────────────────────────────────────────────────────
  const handleSave = useCallback(async () => {
    if (!trip || !preview.active) return;

    if (preview.scope === 'trip') {
      const pt = preview.previewTrip;
      const payload: UpdateTripDto = {
        id:          pt.id,
        title:       pt.title,
        destination: pt.destination,
        budget:      pt.budget,
        interests:   pt.interests ?? undefined,
        tripDays: (pt.tripDays ?? []).map((d) => ({
          id:     d.id,
          date:   d.date,
          places: (d.places ?? []).map((p) => ({ ...p })),
        })),
      };
      await updateTripMut.mutateAsync(payload);

    } else {
      const pd = preview.previewDay;
      const payload: UpdateTripDayDto = {
        id:     pd.id,
        date:   pd.date,
        places: (pd.places ?? []).map((p) => ({ ...p })),
      };
      await updateDayMut.mutateAsync(payload);
    }

    setPreview({ active: false });
    setPrompt('');
  }, [trip, preview, updateTripMut, updateDayMut]);

  // ─── Cancel handler ────────────────────────────────────────────────────────
  const handleCancel = useCallback(() => {
    setPreview({ active: false });
    setSelectedPlace(null);
  }, []);

  // ─── Loading / Error states ────────────────────────────────────────────────
  if (isLoading) {
    return (
      <div className="min-h-screen bg-stone-950 flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <div className="w-8 h-8 border-2 border-amber-500/30 border-t-amber-500 rounded-full animate-spin" />
          <p className="text-stone-500 text-sm">Loading trip…</p>
        </div>
      </div>
    );
  }

  if (error || !displayTrip) {
    return (
      <div className="min-h-screen bg-stone-950 flex items-center justify-center">
        <div className="text-center">
          <p className="text-stone-400 text-lg">Trip not found</p>
          <p className="text-stone-600 text-sm mt-1">
            {error instanceof Error ? error.message : 'Unknown error'}
          </p>
        </div>
      </div>
    );
  }

  // ─── Render ────────────────────────────────────────────────────────────────
  return (
    <div
      className="min-h-screen bg-stone-950 text-stone-100 flex flex-col"
      style={{ fontFamily: "'DM Sans', 'Segoe UI', sans-serif" }}
    >
      {/* Subtle grain overlay */}
      <div
        className="pointer-events-none fixed inset-0 opacity-[0.025] z-0"
        style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E\")" }}
      />

      <div className="relative z-10 flex flex-col flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 py-4 sm:py-6 gap-4 sm:gap-5">

        {/* ── Header ── */}
        <TripHeader trip={displayTrip} isPreviewMode={preview.active} />
        <BackButton to="/trips" />

        {/* ── Day slider ── */}
        {days.length > 0 && (
          <DaySlider
            days={days}
            selectedIndex={safeIndex}
            onSelect={(i) => { setSelectedDayIndex(i); setSelectedPlace(null); }}
            isPreviewMode={preview.active}
          />
        )}

        {/* ── Three-column content ── */}
        <div className="flex-1 grid grid-cols-1 sm:grid-cols-[220px_1fr_1fr] gap-4 min-h-0"
          style={{ height: 'calc(100vh - 340px)', minHeight: '420px' }}>
            
          {/* Left — Accommodation */}
          <div className="hidden sm:block bg-white/[0.03] border border-white/8 rounded-2xl p-4 overflow-y-auto">
            <AccommodationPanel
              places={places}
              selectedPlaceId={selectedPlace?.id ?? null}
              onSelectPlace={setSelectedPlace}
            />
          </div>

          {/* Center — Places list */}
          <div className="bg-white/[0.03] border border-white/8 rounded-2xl p-4 overflow-hidden flex flex-col h-96 sm:h-auto">
            <PlacesList
              places={places}
              selectedPlaceId={selectedPlace?.id ?? null}
              onSelectPlace={setSelectedPlace}
            />
          </div>

          {/* Right — Map */}
          <div className="bg-white/[0.03] border border-white/8 rounded-2xl p-4 overflow-hidden flex flex-col h-64 sm:h-auto">
            <MapPanel
              places={places}
              selectedPlace={selectedPlace}
            />
          </div>
        </div>

        {/* ── Regenerate bar ── */}
        <RegenerateBar
          prompt={prompt}
          onPromptChange={setPrompt}
          onRegenerate={handleRegenerate}
          isLoading={isLoadingPreview}
          isPreviewMode={preview.active}
          onSave={handleSave}
          onCancel={handleCancel}
          isSaving={isSaving}
        />

      </div>
    </div>
  );
}
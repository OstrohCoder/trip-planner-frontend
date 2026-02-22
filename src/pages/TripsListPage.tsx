import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';

import {
  TripsPageHeader,
  TripsSection,
  TripsListSkeleton,
} from '../components/TripsList';
import type { TripDto } from '../types';
import { useDeleteTrip, useTrips } from '../hooks';

/** Returns the latest date string ("YYYY-MM-DD") among all TripDays, or null. */
function getLastDayDate(trip: TripDto): string | null {
  if (!trip.tripDays || trip.tripDays.length === 0) return null;
  return trip.tripDays.reduce((max, d) => (d.date > max ? d.date : max), trip.tripDays[0].date);
}

/** "YYYY-MM-DD" of today in local time. */
function todayDateString(): string {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export default function TripsListPage() {
  const navigate = useNavigate();
  const today = todayDateString();

  const { data: trips, isLoading, error } = useTrips();

  const deleteMutation = useDeleteTrip(); // з useTrips.ts
  const [deletingTripId, setDeletingTripId] = useState<string | null>(null);

  function handleDelete(tripId: string) {
    setDeletingTripId(tripId);
    deleteMutation.mutate(tripId, {
      onSettled: () => setDeletingTripId(null),
    });
  }

  // ── Split trips into past vs upcoming ──────────────────────────────────────
  const { past, upcoming } = useMemo(() => {
    if (!trips) return { past: [], upcoming: [] };

    const past: TripDto[]     = [];
    const upcoming: TripDto[] = [];

    for (const trip of trips) {
      const lastDate = getLastDayDate(trip);
      // Trips with no days go to upcoming by default
      if (lastDate && lastDate < today) {
        past.push(trip);
      } else {
        upcoming.push(trip);
      }
    }

    // Most recent past trips first; soonest upcoming trips first
    past.sort((a, b) => {
      const la = getLastDayDate(a) ?? '';
      const lb = getLastDayDate(b) ?? '';
      return lb.localeCompare(la);
    });
    upcoming.sort((a, b) => {
      const la = getLastDayDate(a) ?? '';
      const lb = getLastDayDate(b) ?? '';
      return la.localeCompare(lb);
    });

    return { past, upcoming };
  }, [trips, today]);

  // ── Trip click → navigate to detail page ───────────────────────────────────
  function handleTripClick(tripId: string) {
    navigate(`/trips/${tripId}`);
  }

  // ─────────────────────────────────────────────────────────────────────────────

  return (
    <div
      className="min-h-screen bg-stone-950 text-stone-100"
      style={{ fontFamily: "'DM Sans', 'Segoe UI', sans-serif" }}
    >
      {/* Grain overlay */}
      <div
        className="pointer-events-none fixed inset-0 opacity-[0.025] z-0"
        style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E\")" }}
      />

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 py-6 sm:py-8 flex flex-col gap-8 sm:gap-10">

        <TripsPageHeader />

        {isLoading && <TripsListSkeleton />}

        {error && (
          <div className="bg-red-500/10 border border-red-500/25 rounded-xl px-5 py-4 text-sm text-red-400">
            {error instanceof Error ? error.message : 'Failed to load trips.'}
          </div>
        )}

        {trips && (
          <>
            <TripsSection
              title="Upcoming Trips"
              trips={upcoming}
              isPast={false}
              emptyMessage="No upcoming trips — plan one!"
              onTripClick={handleTripClick}
              onTripDelete={handleDelete}
              deletingTripId={deletingTripId}
            />

            <TripsSection
              title="Past Trips"
              trips={past}
              isPast={true}
              emptyMessage="No past trips yet."
              onTripClick={handleTripClick}
              onTripDelete={handleDelete}
              deletingTripId={deletingTripId}
            />
          </>
        )}

      </div>
    </div>
  );
}
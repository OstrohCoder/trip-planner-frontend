import { useState, useCallback } from 'react';

import type {
  CreateTripDto,
} from '../types';

import {
  TripInfoFields,
  DestinationBudgetFields,
  DayGeneratorPanel,
  DaysList,
  PlanTripButton,
  type TripDayDraft,
} from '../components/CreateTrip';
import { useCreateTrip } from '@/hooks/useTrips';
import { useNavigate } from 'react-router-dom';
import { BackButton } from '@/components/BackButton';

/** Append ":00" to "HH:mm" → "HH:mm:ss" */
function toTimeString(hhmm: string): string {
  return hhmm ? `${hhmm}:00` : '00:00:00';
}

/** Add `count` calendar days to a "YYYY-MM-DD" string */

/*function addDays(dateStr: string, count: number): string {
  const d = new Date(dateStr + 'T00:00:00');
  d.setDate(d.getDate() + count);
  return d.toISOString().slice(0, 10); //utc date string "YYYY-MM-DD"
}*/
function addDays(dateStr: string, count: number): string {
  const [y, m, d] = dateStr.split('-').map(Number);
  const date = new Date(y, m - 1, d + count); // локальний час, без UTC
  const yy = date.getFullYear();
  const mm = String(date.getMonth() + 1).padStart(2, '0');
  const dd = String(date.getDate()).padStart(2, '0');
  return `${yy}-${mm}-${dd}`;
}
// ─────────────────────────────────────────────────────────────────────────────

export default function CreateTripPage() {
  // ── Trip info ──────────────────────────────────────────────────────────────
  const [title, setTitle]           = useState('');
  const [interests, setInterests]   = useState('');
  const [destination, setDest]      = useState('');
  const [budget, setBudget]         = useState('');

  // ── Day generator ──────────────────────────────────────────────────────────
  //const today = new Date().toISOString().slice(0, 10);
  //const [startDate, setStartDate]   = useState(today); // utc date string "YYYY-MM-DD"
  function localDateString(): string {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }

  const [startDate, setStartDate] = useState(localDateString());
  const [dayCount, setDayCount]     = useState('');
  const [startTime, setStartTime]   = useState('09:00');
  const [endTime, setEndTime]       = useState('21:00');

  // ── Draft days ─────────────────────────────────────────────────────────────
  const [days, setDays]             = useState<TripDayDraft[]>([]);

  // ── Mutation ───────────────────────────────────────────────────────────────
  const createMutation = useCreateTrip();
  const navigate = useNavigate();
  // ── Handlers ───────────────────────────────────────────────────────────────

  const handleAddDays = useCallback(() => {
    const count = parseInt(dayCount, 10);
    if (!startDate || count < 1 || !startTime || !endTime) return;

    const generated: TripDayDraft[] = Array.from({ length: count }, (_, i) => ({
      date:      addDays(startDate, i),
      startTime,
      endTime,
    }));
    setDays(generated);
  }, [startDate, dayCount, startTime, endTime]);

  const handleDayChange = useCallback(
    (index: number, field: keyof TripDayDraft, value: string) => {
      setDays((prev) => prev.map((d, i) => (i === index ? { ...d, [field]: value } : d)));
    },
    [],
  );

  const handleRemoveDay = useCallback((index: number) => {
    setDays((prev) => prev.filter((_, i) => i !== index));
  }, []);

  const handleSubmit = useCallback(() => {
    if (!title.trim() || !destination.trim() || !budget || days.length === 0) return;

    const payload: CreateTripDto = {
      title:       title.trim(),
      destination: destination.trim(),
      budget:      parseFloat(budget),
      interests:   interests.trim() || undefined,
      tripDays:    days.map((d) => ({
        date:      d.date,
        startTime: toTimeString(d.startTime),
        endTime:   toTimeString(d.endTime),
      })),
    };

    createMutation.mutate(payload, {
      onSuccess: (trip) => navigate(`/trips/${trip.id}`),
    });
  }, [title, destination, budget, interests, days, createMutation, navigate]);

  // ── Validation ─────────────────────────────────────────────────────────────
  const hasInvalidDay = days.some((d) => d.startTime >= d.endTime);
  const canSubmit =
    title.trim().length > 0 &&
    destination.trim().length > 0 &&
    parseFloat(budget) > 0 &&
    days.length > 0 &&
    !hasInvalidDay;

  // ─────────────────────────────────────────────────────────────────────────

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

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 py-6 sm:py-8 flex flex-col gap-6 sm:gap-8">

        {/* ── Page heading ── */}
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-stone-100 tracking-tight">
            Plan a new trip
          </h1>
          <p className="text-stone-500 text-sm mt-1">
            Fill in the details and we'll build your itinerary.
          </p>
        </div>

        <BackButton to="/trips" />

        {/* ── Trip name & interests ── */}
        <section className="bg-white/[0.03] border border-white/8 rounded-2xl p-4 sm:p-6">
          <TripInfoFields
            title={title}
            interests={interests}
            onTitleChange={setTitle}
            onInterestsChange={setInterests}
          />
        </section>

        {/* ── Two-column: left config | right days list ── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 items-start">

          {/* Left column */}
          <div className="flex flex-col gap-5">

            {/* Destination & budget */}
            <section className="bg-white/[0.03] border border-white/8 rounded-2xl p-4 sm:p-6">
              <DestinationBudgetFields
                destination={destination}
                budget={budget}
                onDestinationChange={setDest}
                onBudgetChange={setBudget}
              />
            </section>

            {/* Day generator */}
            <section className="bg-white/[0.03] border border-white/8 rounded-2xl p-4 sm:p-6">
              <div className="flex items-center gap-2 mb-4">
                <span>🗓️</span>
                <h2 className="text-xs uppercase tracking-widest text-stone-500 font-medium">
                  Generate Days
                </h2>
              </div>
              <DayGeneratorPanel
                startDate={startDate}
                dayCount={dayCount}
                startTime={startTime}
                endTime={endTime}
                onStartDateChange={setStartDate}
                onDayCountChange={setDayCount}
                onStartTimeChange={setStartTime}
                onEndTimeChange={setEndTime}
                onAddDays={handleAddDays}
              />
            </section>
          </div>

          {/* Right column — days list */}
          <section className="bg-white/[0.03] border border-white/8 rounded-2xl p-4 sm:p-6 flex flex-col h-80 sm:h-[520px]">
            <DaysList
              days={days}
              onDayChange={handleDayChange}
              onRemoveDay={handleRemoveDay}
            />
          </section>
        </div>

        {/* ── Error ── */}
        {createMutation.isError && (
          <div className="bg-red-500/10 border border-red-500/30 rounded-xl px-4 py-3 text-sm text-red-400">
            {createMutation.error instanceof Error
              ? createMutation.error.message
              : 'Something went wrong. Please try again.'}
          </div>
        )}

        {/* ── Submit ── */}
        <PlanTripButton
          isLoading={createMutation.isPending}
          isDisabled={!canSubmit}
          onClick={handleSubmit}
        />

      </div>
    </div>
  );
}

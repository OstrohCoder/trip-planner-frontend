import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { tripsApi } from '../api';
import { queryKeys } from '../lib/queryKeys';
import type { CreateTripDto, PreviewUpdateTripDto, UpdateTripDto } from '../types';

// ─── Queries ──────────────────────────────────────────────────────────────────

export function useTrips() {
  return useQuery({
    queryKey: queryKeys.trips.all(),
    queryFn:  tripsApi.getAll,
  });
}

export function useTrip(tripId: string) {
  return useQuery({
    queryKey: queryKeys.trips.byId(tripId),
    queryFn:  () => tripsApi.getById(tripId),
    enabled:  !!tripId,
  });
}

// ─── Mutations ────────────────────────────────────────────────────────────────

export function useCreateTrip() {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: (data: CreateTripDto) => tripsApi.create(data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: queryKeys.trips.all() });
    },
  });
}

export function useDeleteTrip() {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: (tripId: string) => tripsApi.delete(tripId),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: queryKeys.trips.all() });
    },
  });
}

/**
 * Generates an AI preview of trip changes without persisting them.
 * Returns the previewed TripDto for display in a diff/review UI.
 */
export function usePreviewTrip() {
  return useMutation({
    mutationFn: (data: PreviewUpdateTripDto) => tripsApi.preview(data),
  });
}

/**
 * Applies the previewed changes (PUT /trips).
 * Invalidates both the list and the individual trip.
 */
export function useUpdateTrip() {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: (data: UpdateTripDto) => tripsApi.update(data),
    onSuccess: (updated) => {
      qc.invalidateQueries({ queryKey: queryKeys.trips.all() });
      qc.invalidateQueries({ queryKey: queryKeys.trips.byId(updated.id) });
    },
  });
}
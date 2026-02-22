import { useMutation, useQueryClient } from '@tanstack/react-query';
import { tripDaysApi } from '../api';
import { queryKeys } from '../lib/queryKeys';
import type { PreviewUpdateTripDayDto, UpdateTripDayDto } from '../types';

/**
 * Generates an AI preview for a single day without persisting.
 * Call this with a clarifyingPrompt to get AI-suggested changes.
 */
export function usePreviewTripDay() {
  return useMutation({
    mutationFn: (data: PreviewUpdateTripDayDto) => tripDaysApi.preview(data),
  });
}

/**
 * Applies the confirmed changes to a single day (PUT /trip-days).
 * Invalidates the parent trip query so detail page stays fresh.
 */
export function useUpdateTripDay(tripId?: string) {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: (data: UpdateTripDayDto) => tripDaysApi.update(data),
    onSuccess: () => {
      if (tripId) {
        qc.invalidateQueries({ queryKey: queryKeys.trips.byId(tripId) });
      }
    },
  });
}
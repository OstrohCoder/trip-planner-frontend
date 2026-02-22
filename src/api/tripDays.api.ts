import { apiClient } from './client';
import type {
  TripDayDto,
  UpdateTripDayDto,
  PreviewUpdateTripDayDto,
} from '../types';

export const tripDaysApi = {
  preview: async (data: PreviewUpdateTripDayDto): Promise<TripDayDto> => {
    const res = await apiClient.post<TripDayDto>('/trip-days/preview', data);
    return res.data;
  },

  update: async (data: UpdateTripDayDto): Promise<TripDayDto> => {
    const res = await apiClient.put<TripDayDto>('/trip-days', data);
    return res.data;
  },
};

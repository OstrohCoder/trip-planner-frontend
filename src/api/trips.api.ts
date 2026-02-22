import { apiClient } from './client';
import type {
  TripDto,
  CreateTripDto,
  UpdateTripDto,
  PreviewUpdateTripDto,
} from '../types';

export const tripsApi = {
  getAll: async (): Promise<TripDto[]> => {
    const res = await apiClient.get<TripDto[]>('/trips');
    return res.data;
  },

  getById: async (tripId: string): Promise<TripDto> => {
    const res = await apiClient.get<TripDto>(`/trips/${tripId}`);
    return res.data;
  },

  create: async (data: CreateTripDto): Promise<TripDto> => {
    const res = await apiClient.post<TripDto>('/trips', data);
    return res.data;
  },

  delete: async (tripId: string): Promise<void> => {
    await apiClient.delete(`/trips/${tripId}`);
  },

  preview: async (data: PreviewUpdateTripDto): Promise<TripDto> => {
    const res = await apiClient.post<TripDto>('/trips/preview', data);
    return res.data;
  },

  update: async (data: UpdateTripDto): Promise<TripDto> => {
    const res = await apiClient.put<TripDto>('/trips', data);
    return res.data;
  },
};
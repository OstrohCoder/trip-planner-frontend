// ─── Enums ────────────────────────────────────────────────────────────────────

export const PlaceType = {
  Accommodation: 0,
  Food: 1,
  Activity: 2,
} as const;
export type PlaceType = typeof PlaceType[keyof typeof PlaceType];

export const TransportType = {
  Walk: 0,
  Bike: 1,
  Bus: 2,
  Tram: 3,
  Metro: 4,
  Train: 5,
  Car: 6,
  Taxi: 7,
  Flight: 8,
  Ferry: 9,
} as const;
export type TransportType = typeof TransportType[keyof typeof TransportType];

// ─── Auth ─────────────────────────────────────────────────────────────────────

export interface RegisterRequest {
  email: string;
  name: string;
  password: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface AuthResponse {
  token: string;
  email: string;
  name: string;
}

// ─── Place ────────────────────────────────────────────────────────────────────

export interface PlaceDto {
  id: string;
  tripDayId: string;
  placeType: PlaceType;
  name: string;
  address: string;
  lat: number;
  lng: number;
  startTime: string; // "HH:mm:ss"
  endTime: string;   // "HH:mm:ss"
  transportType: TransportType;
  transportDurationMinutes: number;
}

export interface PlaceRequestDto {
  placeType: PlaceType;
  name: string;
  address: string;
  lat: number;
  lng: number;
  startTime: string; // "HH:mm:ss"
  endTime: string;
  transportType: TransportType;
  transportDurationMinutes: number;
}

export interface UpdatePlaceRequestDto extends PlaceRequestDto {
  id: string;
}

// ─── Trip Day ─────────────────────────────────────────────────────────────────

export interface TripDayDto {
  id: string;
  tripId: string;
  date: string;       // "YYYY-MM-DD"
  createdAt: string;
  updatedAt: string | null;
  places: PlaceDto[] | null;
}

export interface CreateTripDayRequestDto {
  date: string;       // "YYYY-MM-DD"
  startTime: string;  // "HH:mm:ss"
  endTime: string;
}

export interface UpdateTripDayRequestDto {
  id: string;
  date: string;
  places: UpdatePlaceRequestDto[];
}

export interface PreviewUpdateTripDayRequestDto {
  date: string;
  places: PlaceRequestDto[];
}

export interface UpdateTripDayDto {
  id: string;
  date: string;
  places: UpdatePlaceRequestDto[];
}

export interface PreviewUpdateTripDayDto {
  id: string;
  date: string;
  places: PlaceRequestDto[];
  clarifyingPrompt: string;
}

// ─── Trip ─────────────────────────────────────────────────────────────────────

export interface TripDto {
  id: string;
  userId: string;
  title: string;
  destination: string;
  budget: number;
  interests: string | null;
  createdAt: string;
  updatedAt: string | null;
  tripDays: TripDayDto[] | null;
}

export interface CreateTripDto {
  title: string;
  destination: string;
  budget: number;
  tripDays: CreateTripDayRequestDto[];
  interests?: string;
}

export interface UpdateTripDto {
  id: string;
  title: string;
  destination: string;
  budget: number;
  tripDays: UpdateTripDayRequestDto[];
  interests?: string;
}

export interface PreviewUpdateTripDto {
  id: string;
  title: string;
  destination: string;
  budget: number;
  tripDays: PreviewUpdateTripDayRequestDto[];
  clarifyingPrompt: string;
  interests?: string;
}

// ─── Helpers ──────────────────────────────────────────────────────────────────

export const PLACE_TYPE_LABEL: Record<PlaceType, string> = {
  [PlaceType.Accommodation]: 'Accommodation',
  [PlaceType.Food]: 'Food',
  [PlaceType.Activity]: 'Activity',
};

export const TRANSPORT_LABEL: Record<TransportType, string> = {
  [TransportType.Walk]: 'Walk',
  [TransportType.Bike]: 'Bike',
  [TransportType.Bus]: 'Bus',
  [TransportType.Tram]: 'Tram',
  [TransportType.Metro]: 'Metro',
  [TransportType.Train]: 'Train',
  [TransportType.Car]: 'Car',
  [TransportType.Taxi]: 'Taxi',
  [TransportType.Flight]: 'Flight',
  [TransportType.Ferry]: 'Ferry',
};

export const TRANSPORT_ICON: Record<TransportType, string> = {
  [TransportType.Walk]: '🚶',
  [TransportType.Bike]: '🚴',
  [TransportType.Bus]: '🚌',
  [TransportType.Tram]: '🚊',
  [TransportType.Metro]: '🚇',
  [TransportType.Train]: '🚆',
  [TransportType.Car]: '🚗',
  [TransportType.Taxi]: '🚕',
  [TransportType.Flight]: '✈️',
  [TransportType.Ferry]: '⛴️',
};

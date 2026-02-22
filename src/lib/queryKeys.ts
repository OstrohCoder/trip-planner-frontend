export const queryKeys = {
  trips: {
    all:    () => ['trips']                      as const,
    byId:   (id: string) => ['trips', id]        as const,
  },
  tripDays: {
    all:    () => ['tripDays']                   as const,
    byId:   (id: string) => ['tripDays', id]     as const,
  },
} as const;
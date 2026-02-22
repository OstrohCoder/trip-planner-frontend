function SkeletonCard() {
  return (
    <div className="p-5 rounded-2xl border border-white/8 bg-white/[0.03] animate-pulse">
      <div className="h-4 w-2/3 bg-white/8 rounded-lg mb-3" />
      <div className="h-3 w-1/2 bg-white/5 rounded-lg mb-4" />
      <div className="flex gap-3">
        <div className="h-3 w-16 bg-white/5 rounded-lg" />
        <div className="h-3 w-12 bg-white/5 rounded-lg" />
      </div>
    </div>
  );
}

function SkeletonSection({ count = 3 }: { count?: number }) {
  return (
    <div className="flex flex-col gap-4">
      <div className="h-3 w-32 bg-white/8 rounded-lg animate-pulse" />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {Array.from({ length: count }).map((_, i) => (
          <SkeletonCard key={i} />
        ))}
      </div>
    </div>
  );
}

export function TripsListSkeleton() {
  return (
    <div className="flex flex-col gap-10">
      <SkeletonSection count={2} />
      <SkeletonSection count={3} />
    </div>
  );
}
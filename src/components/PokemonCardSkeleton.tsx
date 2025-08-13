const PokemonCardSkeleton = () => {
  return (
    <div className="card-container animate-float">
      <div className="card w-72 overflow-hidden rounded-xl sm:w-80">
        <div className="relative rounded-xl bg-gradient-to-br from-gray-400 via-gray-500 to-gray-600 p-3">
          <div className="shine-lines" />
          <div className="mb-2 flex items-start justify-between">
            <div className="h-6 w-24 animate-pulse rounded bg-white/20"></div>
            <div className="flex items-center gap-1">
              <div className="h-4 w-6 animate-pulse rounded bg-white/20"></div>
              <div className="h-4 w-8 animate-pulse rounded bg-white/20"></div>
            </div>
          </div>

          <div className="relative mb-3 aspect-square overflow-hidden rounded-lg">
            <div className="h-full w-full animate-pulse rounded-lg bg-white/20"></div>
          </div>

          <div className="flex flex-col gap-2">
            <div className="flex flex-wrap gap-1">
              <div className="h-6 w-16 animate-pulse rounded-full bg-white/20"></div>
              <div className="h-6 w-16 animate-pulse rounded-full bg-white/20"></div>
            </div>
          </div>

          <div className="absolute right-3 bottom-3">
            <div className="h-3 w-20 animate-pulse rounded bg-white/20"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PokemonCardSkeleton;

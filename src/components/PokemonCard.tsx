import type { Pokemon } from "@/app/page";

const getTypeGradient = (types: Pokemon["types"]) => {
  if (!types || types.length === 0) {
    return "from-gray-400 via-gray-500 to-gray-600";
  }

  const primaryType = types[0]?.type?.name;

  if (!primaryType) {
    return "from-gray-400 via-gray-500 to-gray-600";
  }

  const typeGradients: Record<string, string> = {
    normal: "from-gray-400 via-gray-500 to-gray-600",
    fire: "from-orange-400 via-amber-500 to-rose-500",
    water: "from-blue-400 via-cyan-500 to-blue-600",
    electric: "from-yellow-400 via-yellow-500 to-orange-500",
    grass: "from-green-400 via-emerald-500 to-green-600",
    ice: "from-cyan-300 via-blue-400 to-cyan-500",
    fighting: "from-red-600 via-red-700 to-red-800",
    poison: "from-purple-400 via-purple-500 to-purple-600",
    ground: "from-yellow-600 via-amber-600 to-orange-600",
    flying: "from-indigo-300 via-purple-400 to-indigo-500",
    psychic: "from-pink-400 via-pink-500 to-purple-500",
    bug: "from-green-500 via-lime-500 to-green-600",
    rock: "from-yellow-700 via-amber-700 to-yellow-800",
    ghost: "from-purple-500 via-purple-600 to-purple-700",
    dragon: "from-indigo-500 via-purple-600 to-indigo-700",
    dark: "from-gray-600 via-gray-700 to-gray-800",
    steel: "from-gray-300 via-gray-400 to-gray-500",
    fairy: "from-pink-300 via-pink-400 to-pink-500",
  };

  return typeGradients[primaryType] || "from-gray-400 via-gray-500 to-gray-600";
};

const getTypeBadgeClasses = (types: Pokemon["types"]) => {
  if (!types || types.length === 0) {
    return "bg-gradient-to-r from-gray-400 to-gray-600";
  }

  const primaryType = types[0]?.type?.name;

  if (!primaryType) {
    return "bg-gradient-to-r from-gray-400 to-gray-600";
  }

  const typeBadgeGradients: Record<string, string> = {
    normal: "bg-gradient-to-r from-gray-400 to-gray-600",
    fire: "bg-gradient-to-r from-orange-400 to-rose-500",
    water: "bg-gradient-to-r from-blue-400 to-blue-600",
    electric: "bg-gradient-to-r from-yellow-400 to-orange-500",
    grass: "bg-gradient-to-r from-green-400 to-green-600",
    ice: "bg-gradient-to-r from-cyan-300 to-cyan-500",
    fighting: "bg-gradient-to-r from-red-600 to-red-800",
    poison: "bg-gradient-to-r from-purple-400 to-purple-600",
    ground: "bg-gradient-to-r from-yellow-600 to-orange-600",
    flying: "bg-gradient-to-r from-indigo-300 to-indigo-500",
    psychic: "bg-gradient-to-r from-pink-400 to-purple-500",
    bug: "bg-gradient-to-r from-green-500 to-green-600",
    rock: "bg-gradient-to-r from-yellow-700 to-yellow-800",
    ghost: "bg-gradient-to-r from-purple-500 to-purple-700",
    dragon: "bg-gradient-to-r from-indigo-500 to-indigo-700",
    dark: "bg-gradient-to-r from-gray-600 to-gray-800",
    steel: "bg-gradient-to-r from-gray-300 to-gray-500",
    fairy: "bg-gradient-to-r from-pink-300 to-pink-500",
  };

  return (
    typeBadgeGradients[primaryType] ||
    "bg-gradient-to-r from-gray-400 to-gray-600"
  );
};

const formatGeneration = (generation: string) => {
  const generationMap: Record<string, string> = {
    "generation-i": "Generation I",
    "generation-ii": "Generation II",
    "generation-iii": "Generation III",
    "generation-iv": "Generation IV",
    "generation-v": "Generation V",
    "generation-vi": "Generation VI",
    "generation-vii": "Generation VII",
    "generation-viii": "Generation VIII",
    "generation-ix": "Generation IX",
  };

  return generationMap[generation] || generation;
};

const PokemonCard = ({ data }: { data: Pokemon }) => {
  const gradientClasses = getTypeGradient(data.types);

  return (
    <div className="card-container animate-float">
      <div className="card w-72 overflow-hidden rounded-xl sm:w-80">
        <div
          className={`relative rounded-xl bg-gradient-to-br ${gradientClasses} p-3`}
        >
          <div className="shine-lines" />
          <div className="mb-2 flex items-start justify-between">
            <h2 className="text-lg font-bold text-white">
              {data.name.charAt(0).toUpperCase() + data.name.slice(1)}
            </h2>
            <div className="flex items-center gap-1">
              <span className="font-bold text-white">HP</span>
              <span className="font-bold text-white">
                {data.stats?.[0]?.base_stat || 0}
              </span>
            </div>
          </div>

          <div className="relative mb-3 aspect-square overflow-hidden rounded-lg">
            <img
              src={data.sprites.front_default}
              alt={data.name}
              className="pokemon-image"
            />
          </div>

          <div className="flex flex-col gap-2">
            <div className="flex flex-wrap gap-1">
              {data.types?.map((type, index) => {
                const typeName = type.type.name;
                const displayTypeName =
                  typeName.charAt(0).toUpperCase() + typeName.slice(1);
                const typeBadgeClasses = getTypeBadgeClasses([type]);

                return (
                  <span
                    key={index}
                    className={`rounded-full px-2 py-1 text-xs font-medium text-white ${typeBadgeClasses}`}
                  >
                    {displayTypeName}
                  </span>
                );
              })}
            </div>
          </div>

          {data.generation && (
            <div className="absolute right-3 bottom-3">
              <span className="text-xs font-bold text-white opacity-90">
                {formatGeneration(data.generation)}
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PokemonCard;

export interface FilterState {
  generation: string;
  types: string[];
  nameSearch: string;
}

interface PokemonFiltersProps {
  filters: FilterState;
  onFiltersChange: (filters: FilterState) => void;
}

const generations = [
  { value: "", label: "All Generations" },
  { value: "generation-i", label: "Generation I" },
  { value: "generation-ii", label: "Generation II" },
  { value: "generation-iii", label: "Generation III" },
  { value: "generation-iv", label: "Generation IV" },
  { value: "generation-v", label: "Generation V" },
  { value: "generation-vi", label: "Generation VI" },
  { value: "generation-vii", label: "Generation VII" },
  { value: "generation-viii", label: "Generation VIII" },
  { value: "generation-ix", label: "Generation IX" },
];

const types = [
  { value: "", label: "All Types" },
  { value: "normal", label: "Normal" },
  { value: "fire", label: "Fire" },
  { value: "water", label: "Water" },
  { value: "electric", label: "Electric" },
  { value: "grass", label: "Grass" },
  { value: "ice", label: "Ice" },
  { value: "fighting", label: "Fighting" },
  { value: "poison", label: "Poison" },
  { value: "ground", label: "Ground" },
  { value: "flying", label: "Flying" },
  { value: "psychic", label: "Psychic" },
  { value: "bug", label: "Bug" },
  { value: "rock", label: "Rock" },
  { value: "ghost", label: "Ghost" },
  { value: "dragon", label: "Dragon" },
  { value: "dark", label: "Dark" },
  { value: "steel", label: "Steel" },
  { value: "fairy", label: "Fairy" },
];

export default function PokemonFilters({
  filters,
  onFiltersChange,
}: PokemonFiltersProps) {
  const handleGenerationChange = (value: string) => {
    onFiltersChange({ ...filters, generation: value });
  };

  const handleTypeChange = (index: number, value: string) => {
    const newTypes = [...filters.types];
    newTypes[index] = value;
    onFiltersChange({ ...filters, types: newTypes });
  };

  const handleNameSearchChange = (value: string) => {
    onFiltersChange({ ...filters, nameSearch: value });
  };

  return (
    <div className="mx-auto mb-8 w-full max-w-4xl">
      <div className="rounded-xl border border-white/20 bg-white/10 p-6 backdrop-blur-sm">
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <div className="flex flex-1 flex-col gap-4 sm:flex-row">
            <div className="flex-1">
              <label
                htmlFor="name-search"
                className="mb-2 block text-sm font-medium text-white"
              >
                Search Pokemon
              </label>
              <input
                id="name-search"
                type="text"
                value={filters.nameSearch}
                onChange={(e) => handleNameSearchChange(e.target.value)}
                placeholder="Search by name"
                className="w-full rounded-lg border border-white/30 bg-white/20 px-3 py-2 text-white placeholder-white/70 focus:border-transparent focus:ring-2 focus:ring-yellow-300 focus:outline-none"
              />
            </div>

            <div className="flex-1">
              <label
                htmlFor="generation-filter"
                className="mb-2 block text-sm font-medium text-white"
              >
                Generation
              </label>
              <select
                id="generation-filter"
                value={filters.generation}
                onChange={(e) => handleGenerationChange(e.target.value)}
                className="w-full rounded-lg border border-white/30 bg-white/20 px-3 py-2 text-white placeholder-white/70 focus:border-transparent focus:ring-2 focus:ring-yellow-300 focus:outline-none"
              >
                {generations.map((gen) => (
                  <option
                    key={gen.value}
                    value={gen.value}
                    className="bg-gray-800 text-white"
                  >
                    {gen.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex-1">
              <label className="mb-2 block text-sm font-medium text-white">
                Type 1
              </label>
              <select
                value={filters.types[0] ?? ""}
                onChange={(e) => handleTypeChange(0, e.target.value)}
                className="w-full rounded-lg border border-white/30 bg-white/20 px-3 py-2 text-white placeholder-white/70 focus:border-transparent focus:ring-2 focus:ring-yellow-300 focus:outline-none"
              >
                {types.map((type) => (
                  <option
                    key={type.value}
                    value={type.value}
                    className="bg-gray-800 text-white"
                  >
                    {type.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex-1">
              <label className="mb-2 block text-sm font-medium text-white">
                Type 2
              </label>
              <select
                value={filters.types[1] ?? ""}
                onChange={(e) => handleTypeChange(1, e.target.value)}
                className="w-full rounded-lg border border-white/30 bg-white/20 px-3 py-2 text-white placeholder-white/70 focus:border-transparent focus:ring-2 focus:ring-yellow-300 focus:outline-none"
              >
                {types.map((type) => (
                  <option
                    key={type.value}
                    value={type.value}
                    className="bg-gray-800 text-white"
                  >
                    {type.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

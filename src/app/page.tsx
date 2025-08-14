"use client";

import PokemonCard from "@/components/PokemonCard";
import PokemonCardSkeleton from "@/components/PokemonCardSkeleton";
import PokemonFilters, { type FilterState } from "@/components/PokemonFilters";
import { useFilters } from "@/components/FilterContext";

const ITEMS_PER_PAGE_OPTIONS = [20, 40, 60, "All"];

export default function HomePage() {
  const {
    filters,
    setFilters,
    filteredPokemon,
    isLoadingAllPokemon,
    currentPage,
    setCurrentPage,
    itemsPerPage,
    setItemsPerPage,
  } = useFilters();

  const handleFiltersChange = (newFilters: FilterState) => {
    setFilters(newFilters);
    setCurrentPage(1);
  };

  const handleItemsPerPageChange = (newItemsPerPage: number | "All") => {
    setItemsPerPage(newItemsPerPage);
    setCurrentPage(1);
  };

  const totalPages =
    itemsPerPage === "All"
      ? 1
      : Math.ceil(filteredPokemon.length / itemsPerPage);
  const startIndex =
    itemsPerPage === "All" ? 0 : (currentPage - 1) * itemsPerPage;
  const endIndex =
    itemsPerPage === "All" ? filteredPokemon.length : startIndex + itemsPerPage;
  const currentPokemon = filteredPokemon.slice(startIndex, endIndex);

  const renderContent = () => {
    if (isLoadingAllPokemon) {
      return (
        <div className="mt-8">
          <div className="mb-4 text-center text-lg opacity-90">
            Loading all Pokemon...
          </div>
          <ul className="grid w-full grid-cols-1 place-items-center gap-16 md:grid-cols-2 md:place-items-start xl:grid-cols-3 2xl:grid-cols-4">
            {Array.from({ length: 8 }).map((_, index) => (
              <PokemonCardSkeleton key={index} />
            ))}
          </ul>
        </div>
      );
    }

    if (filteredPokemon.length === 0) {
      return (
        <div className="mt-8">
          <div className="py-12 text-center">
            <div className="mb-2 text-xl font-medium text-white/80">
              No Pokemon found matching your filters
            </div>
            <div className="text-white/60">
              Try adjusting your search term, generation, or type filters
            </div>
          </div>
        </div>
      );
    }

    return (
      <div className="mt-8">
        <div className="mb-6 flex flex-col items-center gap-4 sm:flex-row sm:justify-between">
          <div className="text-center text-lg opacity-90 sm:text-left">
            Showing {filteredPokemon.length} Pokemon
            {totalPages > 1 && ` (Page ${currentPage} of ${totalPages})`}
          </div>

          <div className="flex items-center gap-2">
            <label htmlFor="items-per-page" className="text-sm text-white/80">
              Pokemon per page:
            </label>
            <select
              id="items-per-page"
              value={itemsPerPage}
              onChange={(e) =>
                handleItemsPerPageChange(
                  e.target.value === "All" ? "All" : Number(e.target.value),
                )
              }
              className="rounded border border-white/20 bg-white/10 px-3 py-1 text-white focus:border-white/40 focus:outline-none [&>option]:bg-gray-800 [&>option]:text-white"
            >
              {ITEMS_PER_PAGE_OPTIONS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>
        </div>

        <ul className="grid w-full grid-cols-1 place-items-center gap-16 md:grid-cols-2 md:place-items-start xl:grid-cols-3 2xl:grid-cols-4">
          {currentPokemon.map((p) => (
            <PokemonCard data={p} key={p.name} />
          ))}
        </ul>

        {totalPages > 1 && (
          <div className="mt-8 flex justify-center gap-2">
            <button
              onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
              disabled={currentPage === 1}
              className="rounded bg-white/10 px-4 py-2 text-white transition-colors hover:bg-white/20 disabled:opacity-50 disabled:hover:bg-white/10"
            >
              Previous
            </button>

            <span className="flex items-center px-4 py-2 text-white">
              {currentPage} / {totalPages}
            </span>

            <button
              onClick={() =>
                setCurrentPage(Math.min(totalPages, currentPage + 1))
              }
              disabled={currentPage === totalPages}
              className="rounded bg-white/10 px-4 py-2 text-white transition-colors hover:bg-white/20 disabled:hover:bg-white/10"
            >
              Next
            </button>
          </div>
        )}
      </div>
    );
  };

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-b from-blue-500 to-purple-600 text-white">
      <div className="container flex flex-col items-center justify-center gap-8 px-4 py-16">
        <h1 className="text-5xl font-extrabold tracking-tight text-white sm:text-[5rem]">
          Pokemon <span className="text-yellow-300">API</span>
        </h1>
        <PokemonFilters
          filters={filters}
          onFiltersChange={handleFiltersChange}
        />
        {renderContent()}
      </div>
    </main>
  );
}

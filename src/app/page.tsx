"use client";

import { useInfiniteQuery } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import { useInView } from "react-intersection-observer";

import PokemonCard from "@/components/PokemonCard";
import PokemonCardSkeleton from "@/components/PokemonCardSkeleton";
import type { FilterState } from "@/components/PokemonFilters";
import PokemonFilters from "@/components/PokemonFilters";

export interface Pokemon {
  id: number;
  name: string;
  url: string;
  sprites: {
    front_default: string;
  };
  stats: Array<{
    base_stat: number;
  }>;
  types: Array<{
    type: {
      name: string;
    };
  }>;
  species: {
    url: string;
  };
  generation?: string;
  evolutionFamily?: string[];
}

interface PokemonListResponse {
  count: number;
  next: string | null;
  previous: string | null;
  results: Array<{
    name: string;
    url: string;
  }>;
}

interface PokemonPageData {
  pokemon: Pokemon[];
  nextPage: number | undefined;
  hasNextPage: boolean;
}

const fetchPokemonList = async ({
  pageParam = 0,
}: {
  pageParam: number;
}): Promise<PokemonPageData> => {
  const limit = 20;
  const offset = pageParam * limit;

  const response = await fetch(
    `https://pokeapi.co/api/v2/pokemon?limit=${limit}&offset=${offset}`,
  );
  const data: PokemonListResponse = await response.json();

  const pokemonWithDetails = await Promise.all(
    data.results.map(async (pokemon) => {
      const pokemonResponse = await fetch(pokemon.url);
      const pokemonData = await pokemonResponse.json();

      const speciesResponse = await fetch(pokemonData.species.url);
      const speciesData = await speciesResponse.json();

      const generation = speciesData.generation.name;

      let evolutionFamily: string[] = [];
      if (speciesData.evolution_chain?.url) {
        try {
          const evolutionResponse = await fetch(
            speciesData.evolution_chain.url,
          );
          const evolutionData = await evolutionResponse.json();

          const extractEvolutionNames = (chain: any): string[] => {
            const names: string[] = [];
            if (chain.species?.name) {
              names.push(chain.species.name);
            }
            if (chain.evolves_to) {
              chain.evolves_to.forEach((evolution: any) => {
                names.push(...extractEvolutionNames(evolution));
              });
            }
            return names;
          };

          evolutionFamily = extractEvolutionNames(evolutionData.chain);
        } catch (error) {
          console.warn(
            `Failed to fetch evolution data for ${pokemon.name}:`,
            error,
          );
        }
      }

      return {
        ...pokemonData,
        generation,
        evolutionFamily,
      } as Pokemon;
    }),
  );

  return {
    pokemon: pokemonWithDetails,
    nextPage: data.next ? pageParam + 1 : undefined,
    hasNextPage: !!data.next,
  };
};

export default function HomePage() {
  const { ref, inView } = useInView();
  const [filters, setFilters] = useState<FilterState>({
    generation: "",
    types: ["", ""],
    nameSearch: "",
  });

  const {
    data,
    error,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    status,
  } = useInfiniteQuery({
    queryKey: ["pokemon"],
    queryFn: fetchPokemonList,
    initialPageParam: 0,
    getNextPageParam: (lastPage: PokemonPageData) => lastPage.nextPage,
  });

  useEffect(() => {
    if (inView && hasNextPage && !isFetchingNextPage) {
      fetchNextPage();
    }
  }, [inView, fetchNextPage, hasNextPage, isFetchingNextPage]);

  const allPokemon =
    data?.pages.flatMap((page: PokemonPageData) => page.pokemon) || [];

  const filteredPokemon = allPokemon.filter((pokemon) => {
    const matchesGeneration =
      !filters.generation || pokemon.generation === filters.generation;

    const selectedTypes = filters.types.filter((type) => type);
    const matchesTypes =
      selectedTypes.length === 0 ||
      selectedTypes.every((selectedType) =>
        pokemon.types?.some((type) => type.type.name === selectedType),
      );

    const matchesNameSearch =
      !filters.nameSearch ||
      (() => {
        const searchTerm = filters.nameSearch.toLowerCase();

        if (pokemon.name.toLowerCase().includes(searchTerm)) {
          return true;
        }

        if (pokemon.evolutionFamily) {
          return pokemon.evolutionFamily.some((evolutionName) =>
            evolutionName.toLowerCase().includes(searchTerm),
          );
        }

        return false;
      })();

    return matchesGeneration && matchesTypes && matchesNameSearch;
  });

  const renderContent = () => {
    if (status === "pending") {
      return (
        <div className="mt-8">
          <ul className="grid w-full grid-cols-1 gap-16 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
            {Array.from({ length: 8 }).map((_, index) => (
              <PokemonCardSkeleton key={index} />
            ))}
          </ul>
        </div>
      );
    }

    if (status === "error") {
      return <div className="text-lg opacity-90">Error: {error.message}</div>;
    }

    return (
      <div className="mt-8">
        {filteredPokemon.length === 0 ? (
          <div className="py-12 text-center">
            <div className="mb-2 text-xl font-medium text-white/80">
              No Pokemon found matching your filters
            </div>
            <div className="text-white/60">
              Try adjusting your search term, generation, or type filters
            </div>
          </div>
        ) : (
          <ul className="grid w-full grid-cols-1 gap-16 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
            {filteredPokemon.map((p: Pokemon) => (
              <PokemonCard data={p} key={p.name} />
            ))}
          </ul>
        )}

        {hasNextPage && filteredPokemon.length > 0 && (
          <div ref={ref} className="mt-8 flex justify-center">
            {isFetchingNextPage ? (
              <div className="text-lg opacity-90">Loading more Pokemon...</div>
            ) : (
              <div className="text-lg opacity-90">Scroll to load more</div>
            )}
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
        <PokemonFilters filters={filters} onFiltersChange={setFilters} />
        {renderContent()}
      </div>
    </main>
  );
}

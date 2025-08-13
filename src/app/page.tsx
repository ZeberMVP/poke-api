"use client";

import { useInfiniteQuery } from "@tanstack/react-query";
import { useInView } from "react-intersection-observer";
import { useEffect } from "react";

import PokemonCard from "@/components/PokemonCard";
import PokemonCardSkeleton from "@/components/PokemonCardSkeleton";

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

      return {
        ...pokemonData,
        generation,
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

  if (status === "pending") {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-b from-blue-500 to-purple-600 text-white">
        <div className="container flex flex-col items-center justify-center gap-8 px-4 py-16">
          <h1 className="text-5xl font-extrabold tracking-tight text-white sm:text-[5rem]">
            Pokemon <span className="text-yellow-300">API</span>
          </h1>

          <div className="mt-8">
            <ul className="grid w-full grid-cols-1 gap-16 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
              {Array.from({ length: 8 }).map((_, index) => (
                <PokemonCardSkeleton key={index} />
              ))}
            </ul>
          </div>
        </div>
      </main>
    );
  }

  if (status === "error") {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-b from-blue-500 to-purple-600 text-white">
        <div className="container flex flex-col items-center justify-center gap-8 px-4 py-16">
          <h1 className="text-5xl font-extrabold tracking-tight text-white sm:text-[5rem]">
            Pokemon <span className="text-yellow-300">API</span>
          </h1>
          <div className="text-lg opacity-90">Error: {error.message}</div>
        </div>
      </main>
    );
  }

  const allPokemon = data.pages.flatMap(
    (page: PokemonPageData) => page.pokemon,
  );

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-b from-blue-500 to-purple-600 text-white">
      <div className="container flex flex-col items-center justify-center gap-8 px-4 py-16">
        <h1 className="text-5xl font-extrabold tracking-tight text-white sm:text-[5rem]">
          Pokemon <span className="text-yellow-300">API</span>
        </h1>

        <div className="mt-8">
          <ul className="grid w-full grid-cols-1 gap-16 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
            {allPokemon.map((p: Pokemon) => (
              <PokemonCard data={p} key={p.name} />
            ))}
          </ul>

          {hasNextPage && (
            <div ref={ref} className="mt-8 flex justify-center">
              {isFetchingNextPage ? (
                <div className="text-lg opacity-90">
                  Loading more Pokemon...
                </div>
              ) : (
                <div className="text-lg opacity-90">Scroll to load more</div>
              )}
            </div>
          )}
        </div>
      </div>
    </main>
  );
}

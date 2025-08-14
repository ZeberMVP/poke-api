"use client";

import { createContext, useContext, useState, useEffect } from "react";
import type { ReactNode } from "react";

import type { FilterState } from "@/components/PokemonFilters";
import type { Pokemon } from "@/types/pokemon";
import { fetchAllPokemon } from "@/utils/pokemonApi";

interface FilterContextType {
  filters: FilterState;
  setFilters: (filters: FilterState) => void;
  allPokemon: Pokemon[];
  isLoadingAllPokemon: boolean;
  filteredPokemon: Pokemon[];
  currentPage: number;
  setCurrentPage: (page: number) => void;
  itemsPerPage: number | "All";
  setItemsPerPage: (items: number | "All") => void;
}

const FilterContext = createContext<FilterContextType | undefined>(undefined);

export function FilterProvider({ children }: { children: ReactNode }) {
  const [filters, setFilters] = useState<FilterState>({
    generation: "",
    types: ["", ""],
    nameSearch: "",
  });
  const [allPokemon, setAllPokemon] = useState<Pokemon[]>([]);
  const [isLoadingAllPokemon, setIsLoadingAllPokemon] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState<number | "All">(20);

  useEffect(() => {
    const fetchAllPokemonData = async () => {
      setIsLoadingAllPokemon(true);
      try {
        const pokemonData = await fetchAllPokemon();
        setAllPokemon(pokemonData);
      } catch (error) {
        console.error("Failed to fetch all Pokemon:", error);
      } finally {
        setIsLoadingAllPokemon(false);
      }
    };

    void fetchAllPokemonData();
  }, []);

  const filteredPokemon = allPokemon.filter((pokemon) => {
    const matchesGeneration =
      !filters.generation || pokemon.generation === filters.generation;

    const selectedTypes = filters.types.filter((type: string) => type);
    const matchesTypes =
      selectedTypes.length === 0 ||
      selectedTypes.every((selectedType: string) =>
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

  return (
    <FilterContext.Provider
      value={{
        filters,
        setFilters,
        allPokemon,
        isLoadingAllPokemon,
        filteredPokemon,
        currentPage,
        setCurrentPage,
        itemsPerPage,
        setItemsPerPage,
      }}
    >
      {children}
    </FilterContext.Provider>
  );
}

export function useFilters() {
  const context = useContext(FilterContext);
  if (context === undefined) {
    throw new Error("useFilters must be used within a FilterProvider");
  }
  return context;
}

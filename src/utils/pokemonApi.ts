import type { EvolutionChain, PokemonDetail } from "@/types/pokemon";

export const fetchPokemonDetail = async (
  id: string,
): Promise<PokemonDetail> => {
  const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);
  const pokemonData = await response.json();

  const speciesResponse = await fetch(pokemonData.species.url);
  const speciesData = await speciesResponse.json();

  return {
    ...pokemonData,
    generation: speciesData.generation.name,
  } as PokemonDetail;
};

export const fetchPokemonByName = async (
  name: string,
): Promise<PokemonDetail> => {
  const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${name}`);
  const pokemonData = await response.json();

  const speciesResponse = await fetch(pokemonData.species.url);
  const speciesData = await speciesResponse.json();

  return {
    ...pokemonData,
    generation: speciesData.generation.name,
  } as PokemonDetail;
};

export const fetchEvolutionChain = async (
  evolutionChainUrl: string,
): Promise<EvolutionChain> => {
  const response = await fetch(evolutionChainUrl);
  return response.json();
};

export const extractEvolutionNames = async (chain: any): Promise<string[]> => {
  const names: string[] = [];

  if (chain.species?.name) {
    names.push(chain.species.name);

    try {
      const speciesResponse = await fetch(
        `https://pokeapi.co/api/v2/pokemon-species/${chain.species.name}`,
      );
      const speciesData = await speciesResponse.json();

      if (speciesData.varieties) {
        for (const variety of speciesData.varieties) {
          if (variety.is_default === false) {
            const formName = variety.pokemon.name.split("-").slice(1).join("-");
            if (formName) {
              names.push(`${chain.species.name}-${formName}`);
            }
          }
        }
      }
    } catch (error) {
      console.warn(`Failed to fetch forms for ${chain.species.name}:`, error);
    }
  }

  if (chain.evolves_to && chain.evolves_to.length > 0) {
    for (const evolution of chain.evolves_to) {
      const evolutionNames = await extractEvolutionNames(evolution);
      names.push(...evolutionNames);
    }
  }

  return names;
};

export const fetchAllPokemon = async (): Promise<any[]> => {
  const response = await fetch("https://pokeapi.co/api/v2/pokemon?limit=1");
  const data = await response.json();
  const totalCount = data.count;

  const allPokemonResponse = await fetch(
    `https://pokeapi.co/api/v2/pokemon?limit=${totalCount}`,
  );
  const allPokemonData = await allPokemonResponse.json();

  const pokemonWithDetails = await Promise.all(
    allPokemonData.results.map(async (pokemon: any) => {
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

          evolutionFamily = await extractEvolutionNames(evolutionData.chain);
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
      };
    }),
  );

  return pokemonWithDetails;
};

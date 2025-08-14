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

export interface PokemonDetail extends Pokemon {
  height: number;
  weight: number;
  abilities: Array<{
    ability: {
      name: string;
    };
    is_hidden: boolean;
  }>;
  stats: Array<{
    base_stat: number;
    stat: {
      name: string;
    };
  }>;
  sprites: {
    front_default: string;
    front_shiny: string;
    other: {
      "official-artwork": {
        front_default: string;
      };
    };
  };
}

interface EvolutionSpecies {
  species: {
    name: string;
    url: string;
  };
  evolves_to: EvolutionSpecies[];
}

export interface EvolutionChain {
  chain: EvolutionSpecies;
}

export interface PokemonListResponse {
  count: number;
  next: string | null;
  previous: string | null;
  results: Array<{
    name: string;
    url: string;
  }>;
}

export interface PokemonPageData {
  pokemon: Pokemon[];
  nextPage: number | undefined;
  hasNextPage: boolean;
}

export interface PokemonApiResponse {
  id: number;
  name: string;
  height: number;
  weight: number;
  sprites: {
    front_default: string;
    front_shiny: string;
    other: {
      "official-artwork": {
        front_default: string;
      };
    };
  };
  stats: Array<{
    base_stat: number;
    stat: {
      name: string;
    };
  }>;
  types: Array<{
    type: {
      name: string;
    };
  }>;
  abilities: Array<{
    ability: {
      name: string;
    };
    is_hidden: boolean;
  }>;
  species: {
    url: string;
  };
}

export interface SpeciesApiResponse {
  generation: {
    name: string;
  };
  evolution_chain: {
    url: string;
  };
  varieties: Array<{
    is_default: boolean;
    pokemon: {
      name: string;
    };
  }>;
}

export interface EvolutionChainApiResponse {
  chain: EvolutionSpecies;
}

export interface PokemonListApiResponse {
  count: number;
  next: string | null;
  previous: string | null;
  results: Array<{
    name: string;
    url: string;
  }>;
}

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

export interface EvolutionChain {
  chain: {
    species: {
      name: string;
      url: string;
    };
    evolves_to: Array<{
      species: {
        name: string;
        url: string;
      };
      evolves_to: Array<{
        species: {
          name: string;
          url: string;
        };
        evolves_to: any[];
      }>;
    }>;
  };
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

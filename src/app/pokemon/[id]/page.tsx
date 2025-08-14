"use client";

export const dynamic = "force-dynamic";

import { useQuery } from "@tanstack/react-query";
import {
  Activity,
  ArrowLeft,
  Heart,
  Shield,
  Target,
  TrendingUp,
  Zap,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useState } from "react";

import TypeBadge from "@/components/TypeBadge";
import {
  extractEvolutionNames,
  fetchEvolutionChain,
  fetchPokemonByName,
  fetchPokemonDetail,
} from "@/utils/pokemonApi";
import {
  formatGeneration,
  getStatColor,
  getTypeGradient,
} from "@/utils/pokemonStyles";

export default function PokemonDetailPage() {
  const params = useParams();
  const pokemonId = params.id as string;
  const [mainImageError, setMainImageError] = useState(false);
  const [evolutionImageErrors, setEvolutionImageErrors] = useState<
    Record<number, boolean>
  >({});

  const {
    data: pokemon,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["pokemon", pokemonId],
    queryFn: () => fetchPokemonDetail(pokemonId),
  });

  const { data: evolutionChain, isLoading: evolutionLoading } = useQuery({
    queryKey: ["evolution-chain", pokemon?.species?.url],
    queryFn: async () => {
      if (!pokemon?.species?.url) return null;
      const response = await fetch(pokemon.species.url);
      const speciesData = (await response.json()) as {
        evolution_chain?: { url: string };
      };
      if (speciesData.evolution_chain?.url) {
        return fetchEvolutionChain(speciesData.evolution_chain.url);
      }
      return null;
    },
    enabled: !!pokemon?.species?.url,
  });

  const { data: evolutionPokemon, isLoading: evolutionPokemonLoading } =
    useQuery({
      queryKey: ["evolution-pokemon", evolutionChain],
      queryFn: async () => {
        if (!evolutionChain) return [];

        const evolutionNames = await extractEvolutionNames(
          evolutionChain.chain,
        );
        const pokemonData = await Promise.all(
          evolutionNames.map((name) => fetchPokemonByName(name)),
        );
        return pokemonData;
      },
      enabled: !!evolutionChain,
    });

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gradient-to-b from-blue-500 to-purple-600">
        <div className="text-xl text-white">Loading Pokémon...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gradient-to-b from-blue-500 to-purple-600">
        <div className="text-xl text-white">Error loading Pokémon</div>
      </div>
    );
  }

  if (!pokemon) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gradient-to-b from-blue-500 to-purple-600">
        <div className="text-xl text-white">Pokémon not found</div>
      </div>
    );
  }

  const gradientClasses = getTypeGradient(pokemon.types);
  const currentPokemonName = pokemon.name;

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-500 to-purple-600">
      <div className="container mx-auto px-4 py-8">
        <Link
          href="/"
          className="mb-8 inline-flex items-center gap-2 text-white transition-colors hover:text-yellow-300"
        >
          <ArrowLeft className="h-5 w-5" />
          Back to Pokémon List
        </Link>

        <div className="grid gap-8 lg:grid-cols-2">
          <div className="space-y-6">
            <div
              className={`rounded-2xl bg-gradient-to-br ${gradientClasses} p-8 text-white`}
            >
              <div className="mb-6 flex items-start justify-between">
                <div>
                  <h1 className="mb-2 text-4xl font-bold">
                    {pokemon.name.charAt(0).toUpperCase() +
                      pokemon.name.slice(1)}
                  </h1>
                  <p className="text-xl opacity-90">
                    #{pokemon.id.toString().padStart(3, "0")}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-lg font-semibold">
                    {formatGeneration(pokemon.generation ?? "")}
                  </p>
                </div>
              </div>

              <div className="mb-6 flex justify-center">
                <div className="relative">
                  {!mainImageError &&
                  (pokemon.sprites.other["official-artwork"].front_default ??
                    pokemon.sprites.front_default) ? (
                    <Image
                      src={
                        pokemon.sprites.other["official-artwork"]
                          .front_default ?? pokemon.sprites.front_default
                      }
                      alt={pokemon.name}
                      width={256}
                      height={256}
                      className="h-64 w-64 object-contain"
                      onError={() => setMainImageError(true)}
                    />
                  ) : (
                    <div className="flex h-64 w-64 items-center justify-center rounded-lg bg-white/10">
                      <div className="text-center text-white/60">
                        <div className="mb-2 text-6xl">?</div>
                        <div className="text-sm">No Image Available</div>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              <div className="mb-4 flex flex-wrap gap-2">
                {pokemon.types?.map((type, index) => (
                  <TypeBadge key={index} type={type} size="lg" />
                ))}
              </div>

              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="opacity-80">Height:</span>
                  <span className="ml-2 font-semibold">
                    {pokemon.height / 10}m
                  </span>
                </div>
                <div>
                  <span className="opacity-80">Weight:</span>
                  <span className="ml-2 font-semibold">
                    {pokemon.weight / 10}kg
                  </span>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-white/20 bg-white/10 p-6 backdrop-blur-sm">
              <h2 className="mb-4 text-2xl font-bold text-white">
                Evolution Chain
              </h2>
              {evolutionLoading || evolutionPokemonLoading ? (
                <div className="text-white">Loading evolutions...</div>
              ) : evolutionPokemon && evolutionPokemon.length > 0 ? (
                <div className="flex flex-wrap gap-4">
                  {evolutionPokemon.map((evolution) => {
                    const isCurrent = evolution.name === currentPokemonName;
                    const evolutionGradient = getTypeGradient(evolution.types);

                    return (
                      <Link
                        key={evolution.id}
                        href={`/pokemon/${evolution.id}`}
                        className={`block transition-transform hover:scale-105 ${
                          isCurrent
                            ? "ring-4 ring-yellow-300 ring-offset-2 ring-offset-blue-500"
                            : ""
                        }`}
                      >
                        <div
                          className={`rounded-xl bg-gradient-to-br ${evolutionGradient} p-4 text-center text-white`}
                        >
                          {!evolutionImageErrors[evolution.id] &&
                          evolution.sprites.front_default ? (
                            <Image
                              src={evolution.sprites.front_default}
                              alt={evolution.name}
                              width={64}
                              height={64}
                              className="mx-auto mb-2 h-16 w-16 object-contain"
                              onError={() =>
                                setEvolutionImageErrors((prev) => ({
                                  ...prev,
                                  [evolution.id]: true,
                                }))
                              }
                            />
                          ) : (
                            <div className="mx-auto mb-2 flex h-16 w-16 items-center justify-center rounded bg-white/10">
                              <div className="text-center text-white/60">
                                <div className="text-lg">?</div>
                              </div>
                            </div>
                          )}
                          <p className="text-sm font-medium capitalize">
                            {evolution.name}
                          </p>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              ) : (
                <div className="text-white opacity-80">No evolutions found</div>
              )}
            </div>
          </div>

          <div className="space-y-6">
            <div className="rounded-2xl border border-white/20 bg-white/10 p-6 backdrop-blur-sm">
              <h2 className="mb-4 text-2xl font-bold text-white">Abilities</h2>
              <div className="space-y-2">
                {pokemon.abilities?.map((ability, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between"
                  >
                    <span className="text-white capitalize">
                      {ability.ability.name.replace("-", " ")}
                    </span>
                    {ability.is_hidden && (
                      <span className="rounded-full bg-yellow-500 px-2 py-1 text-xs text-black">
                        Hidden
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-white/20 bg-white/10 p-6 backdrop-blur-sm">
              <h2 className="mb-4 text-2xl font-bold text-white">Stats</h2>
              <div className="space-y-3">
                {pokemon.stats?.map((stat, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between"
                  >
                    <div className="flex items-center gap-2">
                      {(() => {
                        const statIcons: Record<string, React.ReactNode> = {
                          hp: <Heart className="h-4 w-4" />,
                          attack: <Zap className="h-4 w-4" />,
                          defense: <Shield className="h-4 w-4" />,
                          "special-attack": <Target className="h-4 w-4" />,
                          "special-defense": <Shield className="h-4 w-4" />,
                          speed: <Activity className="h-4 w-4" />,
                        };
                        return (
                          statIcons[stat.stat.name] ?? (
                            <TrendingUp className="h-4 w-4" />
                          )
                        );
                      })()}
                      <span className="text-white capitalize">
                        {stat.stat.name.replace("-", " ")}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="h-2 w-32 rounded-full bg-white/20">
                        <div
                          className={`h-2 rounded-full bg-gradient-to-r from-yellow-400 to-orange-500`}
                          style={{ width: `${(stat.base_stat / 255) * 100}%` }}
                        />
                      </div>
                      <span
                        className={`font-bold ${getStatColor(stat.base_stat)}`}
                      >
                        {stat.base_stat}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

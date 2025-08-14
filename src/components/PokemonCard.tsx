"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";

import TypeBadge from "@/components/TypeBadge";
import { getTypeGradient, formatGeneration } from "@/utils/pokemonStyles";
import type { Pokemon } from "@/types/pokemon";

const PokemonCard = ({ data }: { data: Pokemon }) => {
  const gradientClasses = getTypeGradient(data.types);
  const [imageError, setImageError] = useState(false);

  const handleImageError = () => {
    setImageError(true);
  };

  return (
    <Link
      href={`/pokemon/${data.id}`}
      className="card-container animate-float block"
    >
      <div className="card w-72 cursor-pointer overflow-hidden rounded-xl transition-transform hover:scale-105 sm:w-80">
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
                {data.stats?.[0]?.base_stat ?? 0}
              </span>
            </div>
          </div>

          <div className="relative mb-3 aspect-square overflow-hidden rounded-lg">
            {!imageError && data.sprites.front_default ? (
              <Image
                src={data.sprites.front_default}
                alt={data.name}
                fill
                className="pokemon-image object-contain"
                onError={handleImageError}
                sizes="(max-width: 640px) 288px, 320px"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center bg-white/10">
                <div className="text-center text-white/60">
                  <div className="mb-2 text-4xl">?</div>
                  <div className="text-xs">No Image</div>
                </div>
              </div>
            )}
          </div>

          <div className="flex flex-col gap-2">
            <div className="flex flex-wrap gap-1">
              {data.types?.map((type, index) => (
                <TypeBadge key={index} type={type} size="sm" />
              ))}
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
    </Link>
  );
};

export default PokemonCard;

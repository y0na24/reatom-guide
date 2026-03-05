import { action, atom, wrap } from "@reatom/core";
import { pokemonApi } from "@/entities/pokemon/pokemon.api";
import type { Pokemon } from "@/entities/pokemon/pokemon.types";

export const pokemons = atom<Pokemon[]>([]);
export const isLoading = atom(false);

export const loadPokemons = action(async () => {
  isLoading.set(true);
  try {
    const { data } = await wrap(pokemonApi.getPokemons());
    pokemons.set(data);
  } finally {
    isLoading.set(false);
  }
});

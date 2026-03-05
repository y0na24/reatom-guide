import { httpClient } from "@/shared/api/httpClient";
import type { FetchesRequestConfig } from "@siberiacancode/fetches";
import type { Pokemon } from "./pokemon.types";

export const pokemonApi = {
  getPokemons: async ({
    params,
    config,
  }: FetchesRequestConfig<{ name?: string } | undefined> = {}) => {
    return httpClient.get<Pokemon[]>("/pokemons", {
      ...config,
      query: {
        name_like: params?.name ? params.name : undefined,
      },
    });
  },
};

import {
  atom,
  computed,
  sleep,
  withAsyncData,
  withSearchParams,
  wrap,
} from "@reatom/core";
import { pokemonApi } from "@/entities/pokemon/pokemon.api";

export const searchQuery = atom("").extend(withSearchParams("q"));

export const pokemonsResource = computed(async () => {
  const query = searchQuery().trim();

  if (query) {
    await wrap(sleep(300));
  }

  const { data } = await wrap(
    pokemonApi.getPokemons({
      params: { name: query },
    }),
  );

  return data;
}).extend(withAsyncData({ initState: [] }));

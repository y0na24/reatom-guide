import { SimpleGrid, Text } from "@mantine/core";
import type { Pokemon } from "../pokemon.types";
import { PokemonCard } from "./pokemon-card";

type PokemonsGridProps = {
  pokemons: Pokemon[];
};

export function PokemonsGrid({ pokemons }: PokemonsGridProps) {
  if (pokemons.length === 0) {
    return (
      <Text ta="center" c="dimmed" py="xl">
        No Pokémon found
      </Text>
    );
  }

  return (
    <SimpleGrid cols={{ base: 1, sm: 2, lg: 3 }} spacing="md">
      {pokemons.map((pokemon) => (
        <PokemonCard key={pokemon.id} pokemon={pokemon} />
      ))}
    </SimpleGrid>
  );
}

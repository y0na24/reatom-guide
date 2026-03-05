import { reatomComponent } from "@reatom/react";
import { Container, Stack, TextInput } from "@mantine/core";
import { PokemonsGrid } from "@/entities/pokemon/components/pokemons-grid";
import { PokemonsGridSkeleton } from "./pokemon-card-skeleton";
import { pokemonsResource, searchQuery } from "./pokemons-search.model";

export const PokemonsSearchPage = reatomComponent(() => {
  return (
    <Container size="lg" py="md">
      <Stack gap="lg">
        <TextInput
          value={searchQuery()}
          onChange={(e) => searchQuery.set(e.currentTarget.value)}
          placeholder="Search by name…"
          maw={360}
        />

        {!pokemonsResource.ready() ? (
          <PokemonsGridSkeleton />
        ) : (
          <PokemonsGrid pokemons={pokemonsResource.data()} />
        )}
      </Stack>
    </Container>
  );
});

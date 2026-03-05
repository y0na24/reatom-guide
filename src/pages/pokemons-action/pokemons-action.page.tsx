import { useEffect } from "react";
import { reatomComponent } from "@reatom/react";
import { Center, Container, Loader } from "@mantine/core";
import { PokemonsGrid } from "@/entities/pokemon/components/pokemons-grid";
import { isLoading, loadPokemons, pokemons } from "./pokemons-action.model";

export const PokemonsActionPage = reatomComponent(() => {
  useEffect(() => {
    loadPokemons();
  }, []);

  return (
    <Container size="lg" py="md">
      {isLoading() ? (
        <Center py={80}>
          <Loader />
        </Center>
      ) : (
        <PokemonsGrid pokemons={pokemons()} />
      )}
    </Container>
  );
});

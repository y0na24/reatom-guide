import { reatomComponent } from "@reatom/react";
import { Button, Container, Group } from "@mantine/core";
import { counterRoute } from "@/pages/counter/counter.route";
import { pokemonsActionRoute } from "@/pages/pokemons-action/pokemons-action.route";
import { pokemonsSearchRoute } from "@/pages/pokemons-search/pokemons-search.route";
import { taskListRoute } from "@/pages/task-list/task-list.route";
import { postLikeRoute } from "@/pages/post-like/post-like.route";
import { workflowMonitoringRoute } from "@/pages/workflow-monitoring/workflow-monitoring.route";

export const Header = reatomComponent(() => {
  return (
    <Container size="lg" h="100%">
      <Group h="100%" gap="xs" wrap="wrap">
        <Button variant="subtle" onClick={() => counterRoute.go()}>
          Counter
        </Button>
        <Button variant="subtle" onClick={() => pokemonsActionRoute.go()}>
          Pokémon Action
        </Button>
        <Button variant="subtle" onClick={() => pokemonsSearchRoute.go()}>
          Pokémon Search
        </Button>
        <Button variant="subtle" onClick={() => taskListRoute.go()}>
          Task list
        </Button>
        <Button variant="subtle" onClick={() => postLikeRoute.go()}>
          Like
        </Button>
        <Button variant="subtle" onClick={() => workflowMonitoringRoute.go()}>
          Workflow
        </Button>
      </Group>
    </Container>
  );
});

import { reatomComponent } from "@reatom/react";
import { AppShell } from "@mantine/core";
import { Header } from "./header";
import { counterRoute } from "@/pages/counter/counter.route";
import { CounterPage } from "@/pages/counter/counter.page";
import { pokemonsActionRoute } from "@/pages/pokemons-action/pokemons-action.route";
import { PokemonsActionPage } from "@/pages/pokemons-action/pokemons-action.page";
import { pokemonsSearchRoute } from "@/pages/pokemons-search/pokemons-search.route";
import { PokemonsSearchPage } from "@/pages/pokemons-search/pokemons-search.page";
import { taskListRoute } from "@/pages/task-list/task-list.route";
import { TaskListPage } from "@/pages/task-list/task-list.page";
import { postLikeRoute } from "@/pages/post-like/post-like.route";
import { PostLikePage } from "@/pages/post-like/post-like.page";
import { workflowMonitoringRoute } from "@/pages/workflow-monitoring/workflow-monitoring.route";
import { WorkflowMonitoring } from "@/pages/workflow-monitoring/workflow-monitoring";

export const App = reatomComponent(() => {
  return (
    <AppShell header={{ height: 56 }} padding="md">
      <AppShell.Header>
        <Header />
      </AppShell.Header>
      <AppShell.Main>
        {counterRoute.exact() && <CounterPage />}
        {pokemonsActionRoute.exact() && <PokemonsActionPage />}
        {pokemonsSearchRoute.exact() && <PokemonsSearchPage />}
        {taskListRoute.exact() && <TaskListPage />}
        {postLikeRoute.exact() && <PostLikePage />}
        {workflowMonitoringRoute.exact() && <WorkflowMonitoring />}
      </AppShell.Main>
    </AppShell>
  );
});

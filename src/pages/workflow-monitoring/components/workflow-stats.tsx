import { reatomComponent } from "@reatom/react";
import { SimpleGrid } from "@mantine/core";
import {
  chartData,
  taskStats,
  totalTasksCount,
} from "../model/stats.model";
import { TasksChart } from "./tasks-chart";
import { TaskStats } from "./task-stats/tasks-stats";

export const WorkflowStats = reatomComponent(() => {
  return (
    <SimpleGrid cols={{ base: 1, md: 2 }} spacing="lg">
      <TasksChart chartData={chartData()} />
      <TaskStats total={totalTasksCount()} stats={taskStats()} />
    </SimpleGrid>
  );
});

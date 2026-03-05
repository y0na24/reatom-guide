import { computed, withAsyncData, wrap } from "@reatom/core";
import { taskApi } from "../api/task.api";
import type { TaskStatsDTO } from "../types";
import { getTasksStatsConfig } from "./utils/get-tasks-stats-config";
import { transformByMonthToChartData } from "./utils/transform-by-month-to-chart-data";

const EMPTY_STATS: TaskStatsDTO = {
  totalTasks: 0,
  byStatus: { backlog: 0, in_progress: 0, done: 0 },
  teams: [],
  byMonth: [],
};

export const statsResource = computed(async () => {
  return await wrap(taskApi.getStats());
}).extend(withAsyncData({ initState: EMPTY_STATS }));

export const totalTasksCount = computed(() => statsResource.data().totalTasks);

export const chartData = computed(() => {
  const stats = statsResource.data();
  return transformByMonthToChartData(stats.byMonth, stats.totalTasks);
});

export const taskStats = computed(() => {
  const stats = statsResource.data();
  return getTasksStatsConfig(stats.totalTasks, stats.byStatus);
});

export const teamsOptions = computed(() => {
  const teams = statsResource.data().teams;
  return [
    { label: "Teams", value: "all" },
    ...teams.map((team) => ({ label: team, value: team })),
  ];
});

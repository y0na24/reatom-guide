import type { TaskStatsDTO } from "../../types";
import { getTaskPercent } from "./get-task-percent";

type ByStatus = TaskStatsDTO["byStatus"];

export function getTasksStatsConfig(totalTasks: number, byStatus: ByStatus) {
  return [
    {
      status: "done",
      total: byStatus.done,
      percentOfTotal: getTaskPercent(totalTasks, byStatus.done),
      color: "#4caf50",
    },
    {
      status: "inProgress",
      total: byStatus.in_progress,
      percentOfTotal: getTaskPercent(totalTasks, byStatus.in_progress),
      color: "#2196f3",
    },
    {
      status: "backlog",
      total: byStatus.backlog,
      percentOfTotal: getTaskPercent(totalTasks, byStatus.backlog),
      color: "#ff9800",
    },
  ];
}

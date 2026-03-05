import { Card } from "@mantine/core";
import { TaskBadge } from "../task-badge";
import { ProgressBar } from "../progress-bar";
import { TasksStatsLayout } from "./task-stats-layout";

export type StatusStats = {
  status: string;
  total: number;
  percentOfTotal: string;
  color: string;
};

type TasksStatsProps = {
  total: number;
  stats: StatusStats[];
};

export function TaskStats({ total, stats }: TasksStatsProps) {
  return (
    <Card withBorder padding="md" radius="md">
      <TasksStatsLayout total={total} slot={<ProgressBar stats={stats} />}>
        {stats.map((status) => (
          <TaskBadge
            key={status.status}
            count={status.total}
            progressPercent={status.percentOfTotal}
            title={status.status}
            color={status.color}
          />
        ))}
      </TasksStatsLayout>
    </Card>
  );
}

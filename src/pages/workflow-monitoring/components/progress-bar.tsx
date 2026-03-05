import { Tooltip } from "@mantine/core";
import type { StatusStats } from "./task-stats/tasks-stats";

type ProgressBarProps = {
  stats: StatusStats[];
};

export function ProgressBar({ stats }: ProgressBarProps) {
  return (
    <div
      style={{
        display: "flex",
        height: 8,
        width: "100%",
        overflow: "hidden",
        borderRadius: 999,
        background: "var(--mantine-color-dark-4)",
      }}
    >
      {stats.map((stat) => (
        <Tooltip
          key={stat.status}
          label={`${stat.status}: ${stat.total} (${stat.percentOfTotal}%)`}
        >
          <div
            style={{
              width: `${stat.percentOfTotal}%`,
              backgroundColor: stat.color,
              cursor: "pointer",
            }}
          />
        </Tooltip>
      ))}
    </div>
  );
}

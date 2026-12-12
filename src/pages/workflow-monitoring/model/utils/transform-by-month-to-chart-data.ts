import type { ChartDataItem } from "../../types";

const COLORS = [
  "oklch(0.7 0.15 50)",
  "oklch(0.7 0.15 150)",
  "oklch(0.7 0.15 250)",
  "oklch(0.7 0.15 300)",
  "oklch(0.7 0.15 200)",
  "oklch(0.7 0.15 100)",
  "oklch(0.7 0.15 350)",
];

export function transformByMonthToChartData(
  byMonth: Array<{
    month: string;
    backlog: number;
    in_progress: number;
    done: number;
    total: number;
  }>,
  totalTasks: number,
): ChartDataItem[] {
  return byMonth.map((item, index) => {
    const date = new Date(item.month);
    const monthName = date.toLocaleDateString("en-US", {
      timeZone: "UTC",
      month: "short",
      year: "numeric",
    });

    return {
      name: monthName,
      value: item.total,
      color: COLORS[index % COLORS.length],
      percentage:
        totalTasks > 0 ? ((item.total / totalTasks) * 100).toFixed(1) : "0",
    };
  });
}

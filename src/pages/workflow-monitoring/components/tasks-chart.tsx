import { useState } from "react";
import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";
import { Card, Center, Group, Stack, Text } from "@mantine/core";
import type { ChartDataItem } from "../types";

type TasksChartProps = {
  chartData: ChartDataItem[];
};

export function TasksChart({ chartData }: TasksChartProps) {
  const [activeItem, setActiveItem] = useState<ChartDataItem | null>(null);
  const length = chartData.length;

  if (length === 0) {
    return (
      <Card withBorder padding="md" radius="md" h="100%">
        <Center h={200}>
          <Text c="dimmed">No data</Text>
        </Center>
      </Card>
    );
  }

  return (
    <Card withBorder padding="md" radius="md">
      <Group justify="flex-end" mb="md" mih={22}>
        <Text size="sm" style={{ visibility: activeItem ? "visible" : "hidden" }}>
          <Text span fw={500}>
            {activeItem?.name ?? "—"}
          </Text>{" "}
          <Text span c="dimmed">
            {activeItem
              ? `${activeItem.value} (${activeItem.percentage}%)`
              : "0 (0%)"}
          </Text>
        </Text>
      </Group>

      <div style={{ position: "relative", height: 192 }}>
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={chartData}
              cx="50%"
              cy="50%"
              innerRadius={55}
              outerRadius={75}
              paddingAngle={2}
              dataKey="value"
              strokeWidth={0}
              isAnimationActive={false}
              onMouseEnter={(_, index) => setActiveItem(chartData[index])}
              onMouseLeave={() => setActiveItem(null)}
            >
              {chartData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>

        <Center
          style={{
            position: "absolute",
            inset: 0,
            pointerEvents: "none",
            flexDirection: "column",
          }}
        >
          <Text fw={600} style={{ fontSize: 24 }}>
            {length}
          </Text>
          <Text size="xs" c="dimmed">
            total
          </Text>
        </Center>
      </div>

      <Stack gap="xs" mt="md">
        {chartData.map((item, index) => (
          <Group
            key={index}
            gap="md"
            onMouseEnter={() => setActiveItem(item)}
            onMouseLeave={() => setActiveItem(null)}
          >
            <Group gap={8}>
              <div
                style={{
                  width: 10,
                  height: 10,
                  borderRadius: "50%",
                  backgroundColor: item.color,
                }}
              />
              <Text size="sm" c="dimmed">
                {item.name}
              </Text>
            </Group>
            <Text size="sm" c="dimmed">
              {item.value} ({item.percentage}%)
            </Text>
          </Group>
        ))}
      </Stack>
    </Card>
  );
}

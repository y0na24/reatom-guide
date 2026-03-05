import type { ReactNode } from "react";
import { Group, Stack, Text } from "@mantine/core";

export const TasksStatsLayout = ({
  slot,
  children,
  total,
}: {
  slot: ReactNode;
  children: ReactNode;
  total: number;
}) => {
  return (
    <Stack gap="md">
      <Group justify="space-between" align="baseline">
        <Text fw={600} style={{ fontSize: 28 }}>
          {total}
        </Text>
        <Text size="sm" c="dimmed">
          total tasks
        </Text>
      </Group>
      {slot}
      <Stack gap="xs">{children}</Stack>
    </Stack>
  );
};

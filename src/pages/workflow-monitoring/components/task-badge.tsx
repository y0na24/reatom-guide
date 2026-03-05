import { Group, Text } from "@mantine/core";

type TaskBadgeProps = {
  title: string;
  count: number;
  progressPercent: string;
  color: string;
};

export function TaskBadge({
  title,
  count,
  progressPercent,
  color,
}: TaskBadgeProps) {
  return (
    <Group justify="space-between">
      <Group gap="xs">
        <div
          style={{
            width: 10,
            height: 10,
            borderRadius: "50%",
            backgroundColor: color,
          }}
        />
        <Text size="sm" c="dimmed">
          {title}
        </Text>
      </Group>
      <Text size="sm">
        {count}{" "}
        <Text span c="dimmed">
          ({progressPercent}%)
        </Text>
      </Text>
    </Group>
  );
}

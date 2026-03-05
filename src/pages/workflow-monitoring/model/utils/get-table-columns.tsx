import { ArrowDown, ArrowUp, ArrowUpDown } from "lucide-react";
import { Badge, Group, Text } from "@mantine/core";
import type { Columns } from "../../components/data-table";
import type { SortDirection, SortField, Task } from "../../types";

const statusConfig = {
  backlog: { label: "Backlog", color: "gray" },
  in_progress: { label: "In Progress", color: "blue" },
  done: { label: "Done", color: "violet" },
} as const;

function SortLabel({
  children,
  isActive,
  direction,
}: {
  children: React.ReactNode;
  isActive: boolean;
  direction: SortDirection;
}) {
  const Icon = !isActive
    ? ArrowUpDown
    : direction === "asc"
      ? ArrowUp
      : ArrowDown;

  return (
    <Group gap={4} wrap="nowrap" justify="inherit">
      <span>{children}</span>
      <Icon size={12} opacity={isActive ? 1 : 0.5} />
    </Group>
  );
}

export const getTableColumns = (
  handleSort: (field: SortField) => void,
  sortField: SortField,
  sortDirection: SortDirection,
): Columns<Task> => [
  {
    key: "id",
    header: (
      <SortLabel isActive={sortField === "id"} direction={sortDirection}>
        ID
      </SortLabel>
    ),
    onHeaderClick: () => handleSort("id"),
    render: (value) => (
      <Text ff="monospace" size="sm" c="violet">
        {String(value)}
      </Text>
    ),
  },
  {
    key: "name",
    header: (
      <SortLabel isActive={sortField === "name"} direction={sortDirection}>
        Name
      </SortLabel>
    ),
    onHeaderClick: () => handleSort("name"),
    render: (value) => (
      <Text truncate title={String(value)}>
        {String(value)}
      </Text>
    ),
  },
  {
    key: "team",
    header: (
      <SortLabel isActive={sortField === "team"} direction={sortDirection}>
        Team
      </SortLabel>
    ),
    onHeaderClick: () => handleSort("team"),
    render: (value) => (
      <Text c="dimmed" truncate>
        {String(value || "—")}
      </Text>
    ),
  },
  {
    key: "status",
    ta: "center",
    header: (
      <Group justify="center" gap={4} wrap="nowrap">
        <SortLabel isActive={sortField === "status"} direction={sortDirection}>
          Status
        </SortLabel>
      </Group>
    ),
    onHeaderClick: () => handleSort("status"),
    render: (value) => {
      const config = statusConfig[value as keyof typeof statusConfig];
      return (
        <Badge variant="light" color={config?.color ?? "gray"} size="sm">
          {config?.label ?? String(value)}
        </Badge>
      );
    },
  },
  {
    key: "date",
    header: (
      <SortLabel isActive={sortField === "date"} direction={sortDirection}>
        Date
      </SortLabel>
    ),
    onHeaderClick: () => handleSort("date"),
    render: (value) => <Text c="dimmed">{String(value || "—")}</Text>,
  },
];

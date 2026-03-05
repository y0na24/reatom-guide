import type { ReactNode } from "react";
import { Table, Text } from "@mantine/core";

export type Column<T extends { id: string | number }> = {
  key: keyof T;
  header: ReactNode;
  render?: (value: T[keyof T], row: T) => ReactNode;
  onHeaderClick?: () => void;
  ta?: "left" | "center" | "right";
};

export type Columns<T extends { id: string | number }> = Column<T>[];

type DataTableProps<T extends { id: string | number }> = {
  data: T[];
  columns: Column<T>[];
  emptyMessage?: string;
};

export function DataTable<T extends { id: string | number }>({
  data,
  columns,
  emptyMessage = "No data",
}: DataTableProps<T>) {
  if (data.length === 0) {
    return (
      <Table withTableBorder withColumnBorders>
        <Table.Tbody>
          <Table.Tr>
            <Table.Td colSpan={columns.length}>
              <Text ta="center" c="dimmed" py="xl">
                {emptyMessage}
              </Text>
            </Table.Td>
          </Table.Tr>
        </Table.Tbody>
      </Table>
    );
  }

  return (
    <Table withTableBorder withColumnBorders highlightOnHover layout="fixed">
      <Table.Thead>
        <Table.Tr>
          {columns.map((column) => (
            <Table.Th
              key={String(column.key)}
              onClick={column.onHeaderClick}
              ta={column.ta}
              style={
                column.onHeaderClick
                  ? { cursor: "pointer", userSelect: "none" }
                  : undefined
              }
            >
              {column.header}
            </Table.Th>
          ))}
        </Table.Tr>
      </Table.Thead>
      <Table.Tbody>
        {data.map((row) => (
          <Table.Tr key={row.id}>
            {columns.map((column) => {
              const value = row[column.key];
              return (
                <Table.Td key={String(column.key)} ta={column.ta}>
                  {column.render
                    ? column.render(value, row)
                    : String(value ?? "")}
                </Table.Td>
              );
            })}
          </Table.Tr>
        ))}
      </Table.Tbody>
    </Table>
  );
}

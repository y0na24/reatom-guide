import { Skeleton, Table } from "@mantine/core";

export function TableSkeleton({
  columns = 5,
  rows = 5,
}: {
  columns?: number;
  rows?: number;
}) {
  return (
    <Table withTableBorder>
      <Table.Thead>
        <Table.Tr>
          {Array.from({ length: columns }, (_, i) => (
            <Table.Th key={i}>
              <Skeleton height={12} width={64} />
            </Table.Th>
          ))}
        </Table.Tr>
      </Table.Thead>
      <Table.Tbody>
        {Array.from({ length: rows }, (_, i) => (
          <Table.Tr key={i}>
            {Array.from({ length: columns }, (_, j) => (
              <Table.Td key={j}>
                <Skeleton height={12} />
              </Table.Td>
            ))}
          </Table.Tr>
        ))}
      </Table.Tbody>
    </Table>
  );
}

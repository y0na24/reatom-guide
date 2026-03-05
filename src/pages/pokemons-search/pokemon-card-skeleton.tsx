import { Card, Group, SimpleGrid, Skeleton, Stack } from "@mantine/core";

export function PokemonCardSkeleton() {
  return (
    <Card withBorder padding="lg" radius="md" shadow="sm">
      <Group wrap="nowrap" gap="md">
        <Skeleton height={72} circle />
        <Stack gap={8} style={{ flex: 1 }}>
          <Skeleton height={10} width="20%" />
          <Skeleton height={18} width="50%" />
          <Group gap={6}>
            <Skeleton height={18} width={56} radius="xl" />
            <Skeleton height={18} width={56} radius="xl" />
          </Group>
        </Stack>
      </Group>
    </Card>
  );
}

export function PokemonsGridSkeleton({ count = 6 }: { count?: number }) {
  return (
    <SimpleGrid cols={{ base: 1, sm: 2, lg: 3 }} spacing="md">
      {Array.from({ length: count }, (_, i) => (
        <PokemonCardSkeleton key={i} />
      ))}
    </SimpleGrid>
  );
}

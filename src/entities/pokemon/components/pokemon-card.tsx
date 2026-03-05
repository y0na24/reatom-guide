import { Avatar, Badge, Card, Group, Stack, Text } from "@mantine/core";
import type { Pokemon } from "../pokemon.types";

type PokemonCardProps = {
  pokemon: Pokemon;
};

export function PokemonCard({ pokemon }: PokemonCardProps) {
  return (
    <Card withBorder padding="lg" radius="md" shadow="sm">
      <Group wrap="nowrap" gap="md">
        <Avatar
          src={pokemon.image}
          alt={pokemon.name}
          size={64}
          radius="xl"
          color="gray"
          bg="dark.5"
        />

        <Stack gap={8} style={{ minWidth: 0, flex: 1 }}>
          <div>
            <Text size="xs" c="dimmed" tt="uppercase" fw={600}>
              #{pokemon.id}
            </Text>
            <Text fw={600} size="lg" tt="capitalize" truncate>
              {pokemon.name}
            </Text>
          </div>
          <Group gap={6}>
            {pokemon.types.map((type) => (
              <Badge key={type} variant="light" size="sm" tt="capitalize">
                {type}
              </Badge>
            ))}
          </Group>
        </Stack>
      </Group>
    </Card>
  );
}

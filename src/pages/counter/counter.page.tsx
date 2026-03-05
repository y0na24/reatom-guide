import { reatomComponent } from "@reatom/react";
import { Button, Card, Center, Group, Stack, Text } from "@mantine/core";
import { isAnimating, counter, doubled } from "./counter.model";

export const CounterPage = reatomComponent(() => {
  return (
    <Center mih="calc(100vh - 120px)">
      <Card w={360} padding="xl" radius="md" withBorder>
        <Stack align="center" gap="xl">
          <Stack align="center" gap={4}>
            <Text
              fw={700}
              style={{
                fontSize: 56,
                lineHeight: 1,
                transition: "transform 0.2s, opacity 0.2s",
                transform: isAnimating() ? "scale(1.1)" : "scale(1)",
                opacity: isAnimating() ? 0.7 : 1,
              }}
            >
              {counter()}
            </Text>
            <Text size="xl" c="dimmed">
              ×2 = {doubled()}
            </Text>
          </Stack>

          <Group>
            <Button
              variant="default"
              size="lg"
              onClick={() => counter.set((v) => v - 1)}
            >
              −
            </Button>
            <Button size="lg" onClick={() => counter.set((v) => v + 1)}>
              +
            </Button>
          </Group>

          <Button variant="subtle" size="sm" onClick={() => counter.set(0)}>
            Reset
          </Button>
        </Stack>
      </Card>
    </Center>
  );
});

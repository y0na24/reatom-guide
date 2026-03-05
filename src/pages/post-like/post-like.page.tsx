import { Heart } from "lucide-react";
import { reatomComponent } from "@reatom/react";
import {
  ActionIcon,
  Alert,
  Card,
  Center,
  Checkbox,
  Container,
  Group,
  Image,
  Loader,
  Stack,
  Text,
} from "@mantine/core";
import { failNextLike, postResource, toggleLike } from "./post-like.model";

export const PostLikePage = reatomComponent(() => {
  const post = postResource.data();
  const error = toggleLike.error();

  return (
    <Container size={400} py="xl">
      <Stack gap="lg">
        <Checkbox
          label="Simulate error"
          checked={failNextLike()}
          onChange={(e) => failNextLike.set(e.currentTarget.checked)}
        />

        {!postResource.ready() && (
          <Center py={80}>
            <Loader />
          </Center>
        )}

        {post && (
          <Card withBorder padding={0} radius="md">
            <Card.Section>
              <Image src={post.image} alt={post.caption} h={240} fit="cover" />
            </Card.Section>

            <Group gap="sm" p="md" wrap="nowrap">
              <ActionIcon
                variant="subtle"
                size="lg"
                radius="xl"
                onClick={() => toggleLike()}
                aria-label={post.liked() ? "Unlike" : "Like"}
              >
                <Heart
                  size={22}
                  fill={post.liked() ? "var(--mantine-color-red-6)" : "none"}
                  color={
                    post.liked()
                      ? "var(--mantine-color-red-6)"
                      : "var(--mantine-color-text)"
                  }
                />
              </ActionIcon>

              <Stack gap={2} style={{ minWidth: 0, flex: 1 }}>
                <Text size="sm" fw={600} truncate>
                  {post.author}
                </Text>
                <Text size="sm" c="dimmed" truncate>
                  {post.caption}
                </Text>
              </Stack>
            </Group>
          </Card>
        )}

        {error && (
          <Alert color="red" title="Error">
            {error.message}
          </Alert>
        )}
      </Stack>
    </Container>
  );
});

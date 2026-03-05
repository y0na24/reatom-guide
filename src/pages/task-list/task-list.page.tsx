import { reatomComponent } from "@reatom/react";
import { Center, Container, Loader, Stack } from "@mantine/core";
import { CreateTaskForm } from "./components/create-task-form";
import { TaskItem } from "./components/task-item";
import { todosResource } from "./task-list.model";

export const TaskListPage = reatomComponent(() => {
  return (
    <Container size="sm" py="md">
      <Stack gap="lg">
        <CreateTaskForm />

        {!todosResource.ready() ? (
          <Center py={80}>
            <Loader />
          </Center>
        ) : (
          <Stack
            gap="xs"
            component="ul"
            style={{ listStyle: "none", padding: 0, margin: 0 }}
          >
            {todosResource.data().map((todo) => (
              <TaskItem key={todo.id} todo={todo} />
            ))}
          </Stack>
        )}
      </Stack>
    </Container>
  );
});

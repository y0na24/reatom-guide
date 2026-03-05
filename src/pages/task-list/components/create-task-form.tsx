import { reatomComponent } from "@reatom/react";
import { Button, Group, TextInput } from "@mantine/core";
import { createTodo, newTitle } from "../task-list.model";

export const CreateTaskForm = reatomComponent(() => {
  const loading = !createTodo.ready();

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        createTodo(newTitle());
      }}
    >
      <Group align="flex-end" gap="sm" wrap="nowrap">
        <TextInput
          value={newTitle()}
          onChange={(e) => newTitle.set(e.currentTarget.value)}
          placeholder="New task…"
          disabled={loading}
          style={{ flex: 1 }}
        />
        <Button
          type="submit"
          size="sm"
          loading={loading}
          disabled={!newTitle().trim()}
        >
          Add
        </Button>
      </Group>
    </form>
  );
});

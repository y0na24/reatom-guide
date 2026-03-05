import { Check, Pencil, Trash2, X } from "lucide-react";
import { reatomComponent } from "@reatom/react";
import { ActionIcon, Group, Paper, Text, TextInput } from "@mantine/core";
import type { Todo } from "@/entities/todo/todo.types";
import {
  cancelEdit,
  deleteTodo,
  editingId,
  editTitle,
  startEdit,
  updateTodo,
} from "../task-list.model";

type TaskItemProps = {
  todo: Todo;
};

export const TaskItem = reatomComponent(({ todo }: TaskItemProps) => {
  const isEditing = editingId() === todo.id;
  const isUpdating = !updateTodo.ready();
  const isDeleting = !deleteTodo.ready();

  if (isEditing) {
    return (
      <Paper withBorder p="sm" radius="md" component="li">
        <Group gap="xs" wrap="nowrap">
          <TextInput
            value={editTitle()}
            onChange={(e) => editTitle.set(e.currentTarget.value)}
            disabled={isUpdating}
            size="sm"
            autoFocus
            style={{ flex: 1 }}
          />
          <ActionIcon
            variant="subtle"
            loading={isUpdating}
            disabled={!editTitle().trim()}
            onClick={() => updateTodo(todo)}
          >
            <Check size={16} />
          </ActionIcon>
          <ActionIcon
            variant="subtle"
            disabled={isUpdating}
            onClick={cancelEdit}
          >
            <X size={16} />
          </ActionIcon>
        </Group>
      </Paper>
    );
  }

  return (
    <Paper withBorder p="sm" radius="md" component="li">
      <Group gap="xs" wrap="nowrap" justify="space-between">
        <Text truncate style={{ flex: 1 }}>
          {todo.title}
        </Text>
        <Group gap={4} wrap="nowrap">
          <ActionIcon variant="subtle" onClick={() => startEdit(todo)}>
            <Pencil size={16} />
          </ActionIcon>
          <ActionIcon
            variant="subtle"
            color="red"
            loading={isDeleting}
            onClick={() => deleteTodo(todo.id)}
          >
            <Trash2 size={16} />
          </ActionIcon>
        </Group>
      </Group>
    </Paper>
  );
});

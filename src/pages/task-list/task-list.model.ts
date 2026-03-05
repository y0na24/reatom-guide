import {
  action,
  atom,
  computed,
  withAsync,
  withAsyncData,
  wrap,
} from "@reatom/core";
import { todoApi } from "@/entities/todo/todo.api";
import type { Todo } from "@/entities/todo/todo.types";

export const newTitle = atom("");
export const editingId = atom<string | null>(null);
export const editTitle = atom("");

export const todosResource = computed(async () => {
  const { data } = await wrap(todoApi.getTodos());

  return data
}).extend(withAsyncData({ initState: [] as Todo[] }));

export const createTodo = action(async (title: string) => {
  const trimmed = title.trim();
  if (!trimmed) return;

  const { data } = await wrap(
    todoApi.createTodo({
      params: { title: trimmed, completed: false },
    }),
  );

  todosResource.data.set((list) => [...list, data]);
  newTitle.set("");
}).extend(withAsync());

export const updateTodo = action(async (todo: Todo) => {
  const trimmed = editTitle().trim();
  
  if (!trimmed || trimmed === todo.title) {
    cancelEdit();
    return;
  }

  const { data } = await wrap(
    todoApi.updateTodo({
      params: { ...todo, title: trimmed },
    }),
  );

  todosResource.data.set((list) =>
    list.map((item) => (item.id === data.id ? data : item)),
  );
  
  cancelEdit();
}).extend(withAsync());

export const deleteTodo = action(async (id: string) => {
  await wrap(todoApi.deleteTodo({ params: { id } }));
  todosResource.data.set((list) => list.filter((item) => item.id !== id));

  if (editingId() === id) {
    editingId.set(null);
    editTitle.set("");
  }
}).extend(withAsync());

export const startEdit = (todo: Todo) => {
  editingId.set(todo.id);
  editTitle.set(todo.title);
};

export const cancelEdit = () => {
  editingId.set(null);
  editTitle.set("");
};

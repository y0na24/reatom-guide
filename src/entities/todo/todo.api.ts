import { httpClient } from "@/shared/api/httpClient";
import type { FetchesRequestConfig } from "@siberiacancode/fetches";
import type { Todo } from "./todo.types";

export const todoApi = {
  getTodos: async (config?: FetchesRequestConfig["config"]) => {
    return httpClient.get<Todo[]>("/todos", config);
  },

  createTodo: async ({
    params,
    config,
  }: FetchesRequestConfig<Omit<Todo, "id">>) => {
    return httpClient.post<Todo>("/todos", params, config);
  },

  updateTodo: async ({
    params,
    config,
  }: FetchesRequestConfig<Todo>) => {
    return httpClient.put<Todo>(`/todos/${params.id}`, params, config);
  },

  deleteTodo: async ({
    params,
    config,
  }: FetchesRequestConfig<{ id: string }>) => {
    return httpClient.delete(`/todos/${params.id}`, config);
  },
};

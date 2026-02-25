import { httpClient } from "@/shared/api/httpClient";
import { type User, type Role } from "./user.types";
import type { FetchesRequestConfig } from "@siberiacancode/fetches";

export const userApi = {
  getUsers: async ({
    params: { searchQuery, roles },
    config,
  }: FetchesRequestConfig<{
    searchQuery: string;
    roles: Role[];
  }>) => {
    return httpClient.get<User[]>(`/users`, {
      ...config,
      query: {
        name_like: searchQuery ? searchQuery : undefined,
        role: roles ? roles : undefined,
      },
    });
  },

  getUserById: async ({
    params: { id },
    config,
  }: FetchesRequestConfig<{ id: string }>) => {
    return httpClient.get<User>(`/users/${id}`, config);
  },

  updateUser: async ({
    params: { user },
    config,
  }: FetchesRequestConfig<{ user: User }>) => {
    return httpClient.patch<User>(`/users/${user.id}`, {
      ...config,
      body: user,
    });
  },
};

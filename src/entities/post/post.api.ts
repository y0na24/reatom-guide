import { httpClient } from "@/shared/api/httpClient";
import type { FetchesRequestConfig } from "@siberiacancode/fetches";
import type { Post } from "./post.types";

export const postApi = {
  getPost: async ({
    params,
    config,
  }: FetchesRequestConfig<{ id: string }>) => {
    return httpClient.get<Post>(`/posts/${params.id}`, config);
  },

  updatePost: async ({
    params,
    config,
  }: FetchesRequestConfig<Post>) => {
    return httpClient.put<Post>(`/posts/${params.id}`, params, config);
  },
};

import fetches, { type FetchesResponse } from "@siberiacancode/fetches";

export const httpClient = fetches.create({
  baseURL: "http://localhost:3001",
});

export type ApiResponse<T> = Promise<FetchesResponse<T>>;

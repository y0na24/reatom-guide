import fetches from "@siberiacancode/fetches";

export const httpClient = fetches.create({
  baseURL: "http://localhost:3001",
});

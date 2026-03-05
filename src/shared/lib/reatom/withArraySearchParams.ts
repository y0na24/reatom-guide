import { withSearchParams } from "@reatom/core";

export const withArraySearchParams = <T extends string[]>(key: string) =>
  withSearchParams<T>(key, {
    parse: (value) =>
      value ? (value.split(",") as unknown as T) : ([] as unknown as T),
    serialize: (value) => (value.length > 0 ? value.join(",") : undefined),
  });

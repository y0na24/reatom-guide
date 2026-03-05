import { atom, effect, isInit, withSearchParams } from "@reatom/core";
import { filters } from "./filters.model";

export const PAGE_SIZE_OPTIONS = [
  { label: "25", value: "25" },
  { label: "50", value: "50" },
  { label: "100", value: "100" },
  { label: "200", value: "200" },
] as const;

export const pageSize = atom(25).extend(
  withSearchParams("limit", {
    parse: (value) => {
      const n = Number(value ?? "25");
      return Number.isFinite(n) && n > 0 ? n : 25;
    },
  }),
);

export const currentPage = atom(1).extend(
  withSearchParams("page", {
    parse: (value) => {
      const n = Number(value ?? "1");
      return Number.isFinite(n) && n > 0 ? n : 1;
    },
  }),
  (target) => ({
    next: () => target.set((state) => state + 1),
    prev: () => target.set((state) => Math.max(1, state - 1)),
  }),
);

effect(() => {
  filters.searchQuery();
  filters.status();
  filters.team();
  filters.sortField();
  filters.sortDirection();

  if (isInit()) return;

  currentPage.set(1);
});

export const onPageSizeChange = (size: number) => {
  pageSize.set(size);
  currentPage.set(1);
};

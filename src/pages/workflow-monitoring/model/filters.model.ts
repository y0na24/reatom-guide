import { atom, computed, withSearchParams } from "@reatom/core";
import type { SortDirection, SortField } from "../types";

export const STATUS_OPTIONS = [
  { value: "all", label: "All statuses" },
  { value: "backlog", label: "Backlog" },
  { value: "in_progress", label: "In Progress" },
  { value: "done", label: "Done" },
] as const;

export const filters = {
  searchQuery: atom("").extend(withSearchParams("q")),
  status: atom("all").extend(withSearchParams("status")),
  team: atom("all").extend(withSearchParams("team")),
  sortField: atom<SortField>("id").extend(withSearchParams("sort")),
  sortDirection: atom<SortDirection>("asc").extend(withSearchParams("order")),
};

export const sortColumn = (field: SortField) => {
  if (filters.sortField() === field) {
    filters.sortDirection.set((direction) =>
      direction === "asc" ? "desc" : "asc",
    );
  } else {
    filters.sortField.set(field);
    filters.sortDirection.set("asc");
  }
};

export const clearSearch = () => {
  filters.searchQuery.set("");
};

export const clearFilters = () => {
  filters.status.set("all");
  filters.team.set("all");
  filters.searchQuery.set("");
};

export const hasActiveFilters = computed(
  () =>
    filters.status() !== "all" ||
    filters.team() !== "all" ||
    filters.searchQuery().trim() !== "",
);

import { computed, sleep, withAsyncData, wrap } from "@reatom/core";
import { taskApi } from "../api/task.api";
import type { Task } from "../types";
import { filters, sortColumn } from "./filters.model";
import { currentPage, pageSize } from "./pagination.model";
import { getTableColumns } from "./utils/get-table-columns";

export const tasksResource = computed(async () => {
  const name = filters.searchQuery().trim();

  if (name) {
    await wrap(sleep(300));
  }

  return await wrap(
    taskApi.getTasks({
      page: currentPage(),
      limit: pageSize(),
      sort: filters.sortField(),
      order: filters.sortDirection(),
      name,
      status: filters.status(),
      team: filters.team(),
    }),
  );
}).extend(
  withAsyncData({
    initState: { tasks: [] as Task[], total: 0 },
    status: true,
  }),
);

export const tasks = computed(() => tasksResource.data().tasks);

export const totalTasks = computed(() => tasksResource.data().total);

export const columns = computed(() =>
  getTableColumns(sortColumn, filters.sortField(), filters.sortDirection()),
);

export const isLoading = computed(() => tasksResource.status().isFirstPending);

export const tableError = computed(() => {
  const err = tasksResource.error();
  return err instanceof Error ? err.message : err ? String(err) : null;
});

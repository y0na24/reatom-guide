import { reatomComponent } from "@reatom/react";
import { columns, isLoading, tasks } from "../model/table.model";
import { TableSkeleton } from "./table-skeleton";
import { TasksTable } from "./tasks-table";

export const WorkflowTable = reatomComponent(() => {
  if (isLoading()) {
    return <TableSkeleton />;
  }

  return <TasksTable tasks={tasks()} columns={columns()} />;
});

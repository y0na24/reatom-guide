import type { Task } from "../types";
import { DataTable, type Columns } from "./data-table";

type TasksTableProps = {
  tasks: Task[];
  columns: Columns<Task>;
};

export function TasksTable({ tasks, columns }: TasksTableProps) {
  return (
    <DataTable data={tasks} columns={columns} emptyMessage="No tasks found" />
  );
}

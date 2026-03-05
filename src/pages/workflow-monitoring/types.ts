export type TaskStatus = "backlog" | "in_progress" | "done";

export type Task = {
  id: string;
  name: string;
  team: string;
  url: string;
  status: TaskStatus;
  date: string;
};

export type SortField = "id" | "status" | "name" | "team" | "date";
export type SortDirection = "asc" | "desc";

export type ChartDataItem = {
  name: string;
  value: number;
  color: string;
  percentage: string;
  [key: string]: string | number;
};

export type TaskDTO = {
  id: string;
  task_id: string;
  name: string;
  team: string;
  url: string;
  status: TaskStatus;
  xlsx_date: string;
  created_at: string;
  updated_at: string;
};

export type TaskStatsDTO = {
  totalTasks: number;
  byStatus: {
    backlog: number;
    in_progress: number;
    done: number;
  };
  teams: string[];
  byMonth: Array<{
    month: string;
    backlog: number;
    in_progress: number;
    done: number;
    total: number;
  }>;
};

export type GetTasksPayload = {
  page?: number;
  limit?: number;
  sort?: string;
  order?: "asc" | "desc";
  name?: string;
  status?: string;
  team?: string;
};

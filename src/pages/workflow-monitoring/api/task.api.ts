import { httpClient } from "@/shared/api/httpClient";
import type { GetTasksPayload, Task, TaskDTO, TaskStatsDTO } from "../types";
import { adaptParamsForJsonServer } from "./adapt-params-for-json-server";

const mapTaskDto = (task: TaskDTO): Task => ({
  id: task.task_id,
  name: task.name,
  team: task.team,
  url: task.url,
  status: task.status,
  date: task.xlsx_date,
});

export const taskApi = {
  async getTasks(params?: GetTasksPayload) {
    const query = adaptParamsForJsonServer(params);

    const response = await httpClient.get<TaskDTO[]>("/tasks", {
      query: query as
        | Record<string, string | number | boolean | null | undefined>
        | undefined,
    });


    const total = Number(
      response.headers.get("x-total-count") ?? response.data.length,
    );

    return {
      tasks: response.data.map(mapTaskDto),
      total,
    };
  },

  async getStats() {
    const response = await httpClient.get<TaskStatsDTO[]>("/stats");
    return response.data[0];
  },
};

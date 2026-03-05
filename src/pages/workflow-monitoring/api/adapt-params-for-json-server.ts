import type { GetTasksPayload } from "../types";

export function adaptParamsForJsonServer(
  params?: GetTasksPayload,
): Record<string, unknown> | undefined {
  if (!params) return undefined;

  const { page, limit, sort, order, name, status, team } = params;
  const jsonServerParams: Record<string, unknown> = {};

  if (page !== undefined) jsonServerParams._page = page;
  if (limit !== undefined) jsonServerParams._limit = limit;
  if (sort !== undefined) jsonServerParams._sort = sort;
  if (order !== undefined) jsonServerParams._order = order;

  if (name !== undefined && name.trim() !== "") {
    jsonServerParams.name_like = name;
  }

  if (status !== undefined && status !== "" && status !== "all") {
    jsonServerParams.status = status;
  }
  if (team !== undefined && team !== "" && team !== "all") {
    jsonServerParams.team = team;
  }

  return Object.keys(jsonServerParams).length > 0
    ? jsonServerParams
    : undefined;
}

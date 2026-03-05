import { ROUTES } from "@/shared/routes";
import { reatomRoute } from "@reatom/core";

export const taskListRoute = reatomRoute({
  path: ROUTES.TASK_LIST,
});

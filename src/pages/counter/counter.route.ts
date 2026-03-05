import { ROUTES } from "@/shared/routes";
import { reatomRoute } from "@reatom/core";

export const counterRoute = reatomRoute({
  path: ROUTES.COUNTER,
});

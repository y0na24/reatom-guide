import { reatomForm, reatomRoute, wrap } from "@reatom/core";
import { z } from "zod";
import { userActions } from "@/entities/user/user.store";
import { userToFormData } from "./user-profile-form";
import { toast } from "sonner";
import { m } from "@/shared/lib/paraglide/messages";
import { homeRoute } from "../home/home.route";

export const userRoute = reatomRoute({
  path: "users/:userId",
  async loader({ userId }) {
    const user = await wrap(userActions.getUserById(userId));

    if (!user) return;

    return reatomForm(userToFormData(user), {
      onSubmit: async (data) => {
        await wrap(
          userActions.updateUser({
            ...data,
            id: userId,
            role: data.role,
          }),
        );

        toast.success(m["userRoute.userUpdatedSuccessfully"]());

        homeRoute.go();
      },
    });
  },
  params: z.object({
    userId: z.string(),
  }),
});

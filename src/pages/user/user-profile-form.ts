import { z } from "zod";
import { type User } from "@/entities/user/user.types";
import { m } from "@/shared/lib/paraglide/messages";
import { reatomField } from "@reatom/core";
import { reatomLoc } from "@/shared/locale";

export const userProfileSchema = z.object({
  name: z.string().min(1, "Name is required"),
  email: z.string().min(1, "Email is required").email("Invalid email"),
  phone: z.string(),
  role: z.enum(["developer", "manager", "designer", "other"]),
  notify_email: z.boolean(),
  notify_sms: z.boolean(),
  notify_push: z.boolean(),
});

export type UserProfileFormData = z.infer<typeof userProfileSchema>;

export const userToFormData = (user: User) => ({
  name: user.name,
  email: user.email,
  phone: user.phone,
  role: reatomField(user.role),
  notify_email: user.notify_email,
  notify_sms: user.notify_sms,
  notify_push: user.notify_push,
});

export const roles = reatomLoc(
  () => [
    { value: "developer", label: m["roles.developer"]() },
    { value: "manager", label: m["roles.manager"]() },
    { value: "designer", label: m["roles.designer"]() },
    { value: "other", label: m["roles.other"]() },
  ],
  "roles",
);

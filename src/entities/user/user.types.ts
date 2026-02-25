export type Role = "developer" | "manager" | "designer" | "other";

export type User = {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: Role;
  notify_email: boolean;
  notify_sms: boolean;
  notify_push: boolean;
  avatar?: string;
};

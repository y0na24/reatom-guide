import type { ReactNode } from "react";
import { List } from "@/shared/ui/list";
import type { User } from "../user.types";

type UsersListProps = {
  users: User[];
  renderUser: (user: User) => ReactNode;
};

export const UsersList = ({ users, renderUser }: UsersListProps) => {
  return (
    <List
      data={users}
      renderData={renderUser}
      className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
    />
  );
};

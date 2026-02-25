import {
  action,
  wrap,
  memoKey,
  atom,
  computed,
  sleep,
  withAsyncData,
} from "@reatom/core";
import { userApi } from "./user.api";
import type { User, Role } from "./user.types";

export const searchQuery = atom("");
export const roleFilter = atom<Role[]>([]);

export const usersResource = computed(async () => {
  const query = searchQuery();
  const roles = roleFilter();

  if (query) {
    await wrap(sleep(300));
  }

  const { data: users } = await wrap(
    memoKey(`${query}-${roles.toString()}`, () =>
      userApi.getUsers({ params: { searchQuery: query, roles } }),
    ),
  );

  return users;
}).extend(withAsyncData({ initState: [] }));

const getUserById = action(async (id: string) => {
  const { data: user } = await wrap(
    memoKey(id, () => userApi.getUserById({ params: { id } })),
  );

  return user;
});

const updateUser = action(async (user: User) => {
  const { data: updatedUser } = await wrap(
    userApi.updateUser({ params: { user } }),
  );

  usersResource.data.set((users) =>
    users.map((u) => (u.id === user.id ? updatedUser : u)),
  );

  return user;
});

export const userActions = { getUserById, updateUser };

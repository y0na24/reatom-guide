import { reatomComponent } from "@reatom/react";
import { ErrorScreen } from "@/shared/ui/error-screen";
import { UsersList } from "@/entities/user/components/users-list";
import { UserCard } from "@/entities/user/components/user-card";
import { UserCardSkeleton } from "@/entities/user/components/user-card-skeleton";
import {
  roleFilter,
  searchQuery,
  usersResource,
} from "@/entities/user/user.store";
import { homeRoute } from "./home.route";
import { UserSearchInput } from "../../entities/user/components/user-search-input";
import { RoleCombobox } from "@/entities/user/components/role-combobox";
import { m } from "@/shared/lib/paraglide/messages";
import { PageContainer } from "@/shared/ui/container";
import { roles } from "../user/user-profile-form";

export const HomePage = reatomComponent(() => {
  const users = usersResource.data();
  const isLoading = !usersResource.ready();
  const isError = Boolean(homeRoute.loader.error());

  if (isError || !users) {
    return <ErrorScreen message={m["homePage.failedToLoadUsers"]()} />;
  }

  return (
    <PageContainer>
      <h1 className="mb-8 text-center text-3xl font-semibold">
        {m["homePage.title"]()}
      </h1>

      <div className="mb-6 flex gap-4">
        <div className="flex-1">
          <UserSearchInput atom={searchQuery} />
        </div>
        <div className="w-48">
          <RoleCombobox roles={roles()} atom={roleFilter} />
        </div>
      </div>

      {isLoading ? (
        <UserCardSkeleton count={9} />
      ) : (
        <UsersList
          users={users}
          renderUser={(user) => <UserCard user={user} />}
        />
      )}
    </PageContainer>
  );
});

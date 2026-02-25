import { reatomComponent } from "@reatom/react";
import { userRoute } from "./user.route";
import { UserProfileForm } from "./components/user-profile/user-profile";
import { Spinner } from "@/shared/ui/spinner";

export const UserPage = reatomComponent(() => {
  const userForm = userRoute.loader.data();

  if (!userRoute.loader.ready() || !userForm) {
    return (
      <Spinner className="flex h-96 items-center justify-center" size="lg" />
    );
  }

  return <UserProfileForm form={userForm} />;
});

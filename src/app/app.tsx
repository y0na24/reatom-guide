import { HomePage } from "../pages/home/home.page";
import { UserPage } from "../pages/user/user.page";
import { reatomComponent } from "@reatom/react";
import { homeRoute } from "../pages/home/home.route";
import { userRoute } from "../pages/user/user.route";
import { Toaster } from "sonner";
import { Header } from "./header";
import { localeAtom } from "../shared/locale";

export const App = reatomComponent(() => {
  localeAtom();

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        {homeRoute.exact() && <HomePage />}
        {userRoute() && <UserPage />}
      </main>
      <Toaster duration={1000} richColors position="bottom-right" />
    </div>
  );
});

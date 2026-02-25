import type { ReactNode } from "react";

type UserProfileLayoutProps = {
  children: ReactNode;
};

export function UserProfileLayout({ children }: UserProfileLayoutProps) {
  return (
    <div className="flex w-full mt-10 items-center justify-center">
      <div className="w-full max-w-xl px-4">
        <div className="space-y-8">{children}</div>
      </div>
    </div>
  );
}

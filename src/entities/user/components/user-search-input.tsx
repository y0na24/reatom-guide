import { reatomComponent } from "@reatom/react";
import { TextField } from "@/shared/ui/TextField";
import type { Atom } from "@reatom/core";
import { m } from "@/shared/lib/paraglide/messages";

type UserSearchInputProps = {
  atom: Atom<string>;
};

export const UserSearchInput = reatomComponent<UserSearchInputProps>(
  ({ atom }) => {
    return (
      <TextField
        type="text"
        placeholder={m["userSearchInput.searchByName"]()}
        value={atom()}
        onChange={(e) => atom.set(e.target.value)}
        className="w-full rounded-md border border-input bg-background px-4 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-ring"
      />
    );
  },
);

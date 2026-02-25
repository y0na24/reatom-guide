import { reatomComponent } from "@reatom/react";
import { MultiCombobox } from "@/shared/ui/combobox";
import { type Role } from "../user.types";
import type { Atom } from "@reatom/core";
import { m } from "@/shared/lib/paraglide/messages";

export const RoleCombobox = reatomComponent(
  ({
    atom,
    roles,
  }: {
    atom: Atom<Role[]>;
    roles: { value: string; label: string }[];
  }) => {
    return (
      <MultiCombobox
        options={roles}
        selected={atom()}
        onChange={(values) => atom.set(values as Role[])}
        placeholder={m["roleCombobox.filterByRole"]()}
      />
    );
  },
);

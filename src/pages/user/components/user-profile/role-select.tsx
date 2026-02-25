import { reatomComponent } from "@reatom/react";
import { Label } from "@/shared/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/shared/ui/select";
import { m } from "@/shared/lib/paraglide/messages";
import type { Role } from "@/entities/user/user.types";
import type { FieldAtom } from "@reatom/core";

type RoleSelectProps = {
  field: FieldAtom<Role, Role>;
  options: { value: string; label: string }[];
};

export const RoleSelect = reatomComponent<RoleSelectProps>(
  ({ field, options }) => {
    const error = field.validation().error;

    return (
      <div className="space-y-2">
        <Label>{m["roleSelect.role"]()}</Label>
        <Select
          value={field()}
          onValueChange={(val) => field.change(val as Role)}
        >
          <SelectTrigger>
            <SelectValue placeholder={m["roleSelect.selectARole"]()} />
          </SelectTrigger>
          <SelectContent>
            {options.map((option) => (
              <SelectItem key={option.value} value={option.value}>
                {option.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        {error && <p className="text-sm text-destructive">{error}</p>}
      </div>
    );
  },
);

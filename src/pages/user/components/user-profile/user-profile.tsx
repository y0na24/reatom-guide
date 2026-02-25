import { reatomComponent } from "@reatom/react";
import { UserAvatar } from "@/entities/user/components/user-avatar";
import { TextField } from "@/shared/ui/TextField";
import { CheckboxField } from "@/shared/ui/CheckboxField";
import { roles } from "../../user-profile-form";
import type { FieldAtom, Form } from "@reatom/core";
import { Button } from "@/shared/ui/button";
import { RoleSelect } from "./role-select";
import { UserProfileLayout } from "./user-profile.layout";
import { Form as FormComponent } from "@/shared/ui/form";
import { m } from "@/shared/lib/paraglide/messages";
import type { Role } from "@/entities/user/user.types";

type UserProfileFormProps = {
  form: Form<{
    name: string;
    email: string;
    phone: string;
    role: FieldAtom<Role, Role>;
    notify_email: boolean;
    notify_sms: boolean;
    notify_push: boolean;
  }>;
};

export const UserProfileForm = reatomComponent<UserProfileFormProps>(
  ({ form }) => {
    const { fields, submit } = form;

    return (
      <UserProfileLayout>
        <UserAvatar name={fields.name()} email={fields.email()} />

        <FormComponent onSubmit={submit} className="space-y-6">
          <TextField
            label={m["userProfile.name"]()}
            placeholder={m["userProfile.enterYourName"]()}
            value={fields.name()}
            onChange={(e) => fields.name.change(e.target.value)}
            error={fields.name.validation().error}
          />

          <TextField
            label={m["userProfile.email"]()}
            type="email"
            placeholder={m["userProfile.enterYourEmail"]()}
            value={fields.email()}
            onChange={(e) => fields.email.change(e.target.value)}
            error={fields.email.validation().error}
          />

          <TextField
            label={m["userProfile.phone"]()}
            placeholder={m["userProfile.enterYourPhone"]()}
            value={form.fields.phone()}
            onChange={(e) => fields.phone.change(e.target.value)}
          />

          <RoleSelect field={fields.role} options={roles()} />

          <div className="space-y-3">
            <CheckboxField
              label={m["userProfile.emailNotifications"]()}
              checked={fields.notify_email()}
              onCheckedChange={(checked) => fields.notify_email.change(checked)}
            />

            <CheckboxField
              label={m["userProfile.smsNotifications"]()}
              checked={fields.notify_sms()}
              onCheckedChange={(checked) => fields.notify_sms.change(checked)}
            />

            <CheckboxField
              label={m["userProfile.pushNotifications"]()}
              checked={fields.notify_push()}
              onCheckedChange={(checked) => fields.notify_push.change(checked)}
            />
          </div>

          <Button type="submit" className="w-full">
            {m["userProfile.save"]()}
          </Button>
        </FormComponent>
      </UserProfileLayout>
    );
  },
);

import { reatomComponent } from "@reatom/react";
import { wrap } from "@reatom/core";
import { userRoute } from "@/pages/user/user.route";
import { type User } from "@/entities/user/user.types";
import { Card, CardContent, CardHeader } from "@/shared/ui/card";
import { Badge } from "@/shared/ui/badge";
import { Button } from "@/shared/ui/button";
import { m } from "../../../shared/lib/paraglide/messages";

const roleVariants: Record<string, "default" | "secondary" | "outline"> = {
  developer: "default",
  manager: "secondary",
  designer: "outline",
  other: "outline",
};

type UserCardProps = {
  user: User;
};

export const UserCard = reatomComponent<UserCardProps>(({ user }) => {
  return (
    <Card>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <span className="text-lg font-medium">{user.name}</span>
          <Badge variant={roleVariants[user.role] || "outline"}>
            {m[`roles.${user.role}`]()}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-1">
        <p className="text-sm text-muted-foreground">{user.email}</p>
        <p className="text-sm text-muted-foreground">{user.phone}</p>
        <Button
          className="mt-4 w-full"
          onClick={wrap(() => userRoute.go({ userId: user.id }))}
        >
          {m["userCard.viewProfile"]()}
        </Button>
      </CardContent>
    </Card>
  );
});

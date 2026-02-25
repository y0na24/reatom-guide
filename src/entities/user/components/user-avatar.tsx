import { Avatar, AvatarFallback } from "@/shared/ui/avatar"

export const UserAvatar = ({
  name,
  email,
}: {
  name: string
  email: string
}) => {
  return (
    <div className="flex flex-col items-center gap-3">
      <Avatar className="h-20 w-20">
        <AvatarFallback className="text-xl">
          {name ? name[0].toUpperCase() : "?"}
        </AvatarFallback>
      </Avatar>
      <div className="text-center">
        <p className="text-lg font-medium">
          {name}
        </p>
        <p className="text-sm text-muted-foreground">
          {email}
        </p>
      </div>
    </div>
  )
}

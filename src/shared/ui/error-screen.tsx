import { AlertCircle } from "lucide-react";
import { m } from "@/shared/lib/paraglide/messages";

type ErrorScreenProps = {
  message?: string;
};

export function ErrorScreen({
  message = m["errorScreen.loadingError"](),
}: ErrorScreenProps) {
  return (
    <div className="flex flex-col items-center justify-center gap-2 py-8 text-muted-foreground">
      <AlertCircle className="h-8 w-8" />
      <p>{message}</p>
    </div>
  );
}

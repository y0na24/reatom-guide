import type { ReactNode, ComponentProps } from "react";

type FormProps = {
  children: ReactNode;
  onSubmit?: () => void;
} & Omit<ComponentProps<"form">, "onSubmit">;

export function Form({ children, onSubmit, ...props }: FormProps) {
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit?.();
      }}
      {...props}
    >
      {children}
    </form>
  );
}

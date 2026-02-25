import { type ReactNode, useId } from "react";

type NativeSelectOptionProps = {
  value: string;
  children: ReactNode;
};

export function NativeSelectOption({
  value,
  children,
}: NativeSelectOptionProps) {
  return <option value={value}>{children}</option>;
}

type NativeSelectProps = {
  children: ReactNode;
  className?: string;
  defaultValue?: string;
  value?: string;
  onChange?: (value: string) => void;
};

export function NativeSelect({
  children,
  className,
  defaultValue,
  value,
  onChange,
}: NativeSelectProps) {
  const id = useId();

  return (
    <select
      id={id}
      className={className}
      defaultValue={defaultValue}
      value={value}
      onChange={(e) => onChange?.(e.target.value)}
    >
      {children}
    </select>
  );
}

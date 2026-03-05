import { Select } from "@mantine/core";

type Item = { value: string; label: string };

type TeamSelectProps = {
  value: string;
  onValueChange: (value: string) => void;
  items: Item[];
};

export const TeamSelect = ({
  value,
  onValueChange,
  items,
}: TeamSelectProps) => {
  return (
    <Select
      value={value}
      onChange={(v) => onValueChange(v ?? "all")}
      data={items}
      allowDeselect={false}
      w={160}
    />
  );
};

import { Select } from "@mantine/core";

type Item = { value: string; label: string };

type TaskStatusSelectProps = {
  value: string;
  onValueChange: (value: string) => void;
  items: Item[];
};

export const TaskStatusSelect = ({
  value,
  onValueChange,
  items,
}: TaskStatusSelectProps) => {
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

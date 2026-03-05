import { CloseButton, TextInput } from "@mantine/core";
import { Search } from "lucide-react";

type SearchInputProps = {
  value: string;
  onChange: (value: string) => void;
  onClear: () => void;
};

export function SearchInput({ value, onChange, onClear }: SearchInputProps) {
  return (
    <TextInput
      value={value}
      onChange={(e) => onChange(e.currentTarget.value)}
      placeholder="Search..."
      leftSection={<Search size={14} />}
      rightSection={
        value && <CloseButton size="sm" onClick={onClear} aria-label="Clear" />
      }
      w={220}
    />
  );
}

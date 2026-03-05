import { reatomComponent } from "@reatom/react";
import { ActionIcon, Group } from "@mantine/core";
import { X } from "lucide-react";
import {
  STATUS_OPTIONS,
  clearFilters,
  clearSearch,
  filters,
  hasActiveFilters,
} from "../model/filters.model";
import { teamsOptions } from "../model/stats.model";
import { SearchInput } from "./search-input";
import { TaskStatusSelect } from "./task-status-select";
import { TeamSelect } from "./team-select";

export const WorkflowFilters = reatomComponent(() => {
  return (
    <Group gap="sm" wrap="wrap">
      <TaskStatusSelect
        value={filters.status()}
        onValueChange={(value) => filters.status.set(value)}
        items={[...STATUS_OPTIONS]}
      />
      <TeamSelect
        value={filters.team()}
        onValueChange={(value) => filters.team.set(value)}
        items={teamsOptions()}
      />
      <SearchInput
        value={filters.searchQuery()}
        onChange={(value) => filters.searchQuery.set(value)}
        onClear={clearSearch}
      />
      {hasActiveFilters() && (
        <ActionIcon
          variant="subtle"
          onClick={clearFilters}
          aria-label="Clear filters"
        >
          <X size={16} />
        </ActionIcon>
      )}
    </Group>
  );
});

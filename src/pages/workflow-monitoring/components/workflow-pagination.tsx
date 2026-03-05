import { reatomComponent } from "@reatom/react";
import { ActionIcon, Group, Select, Text } from "@mantine/core";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { getPaginationInfo } from "../model/utils/get-pagination-info";
import {
  currentPage,
  onPageSizeChange,
  PAGE_SIZE_OPTIONS,
  pageSize,
} from "../model/pagination.model";
import { totalTasks } from "../model/table.model";

export const WorkflowPagination = reatomComponent(() => {
  const total = totalTasks();
  const page = currentPage();
  const size = pageSize();
  const totalPages = Math.max(1, Math.ceil(total / size) || 1);

  return (
    <Group justify="space-between" w="100%">
      <Group gap="xs">
        <Text size="sm" c="dimmed">
          Show:
        </Text>
        <Select
          value={String(size)}
          onChange={(v) => onPageSizeChange(Number(v))}
          data={[...PAGE_SIZE_OPTIONS]}
          allowDeselect={false}
          w={80}
        />
      </Group>

      <Group gap="sm">
        <Text size="sm" c="dimmed">
          {getPaginationInfo(total, page, size)}
        </Text>
        <Group gap={4}>
          <ActionIcon
            variant="default"
            disabled={page <= 1}
            onClick={currentPage.prev}
          >
            <ChevronLeft size={16} />
          </ActionIcon>
          <ActionIcon
            variant="default"
            disabled={page >= totalPages}
            onClick={currentPage.next}
          >
            <ChevronRight size={16} />
          </ActionIcon>
        </Group>
      </Group>
    </Group>
  );
});

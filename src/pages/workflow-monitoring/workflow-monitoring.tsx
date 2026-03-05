import { reatomComponent } from "@reatom/react";
import { Alert, Container, Stack } from "@mantine/core";
import { WorkflowFilters } from "./components/workflow-filters";
import { WorkflowPagination } from "./components/workflow-pagination";
import { WorkflowStats } from "./components/workflow-stats";
import { WorkflowTable } from "./components/workflow-table";
import { tableError } from "./model/table.model";

export const WorkflowMonitoring = reatomComponent(() => {
  const error = tableError();

  return (
    <Container size="lg" py="md">
      <Stack gap="lg">
        {error && (
          <Alert color="red" title="Error">
            {error}
          </Alert>
        )}

        <WorkflowStats />
        <WorkflowFilters />
        <WorkflowTable />
        <WorkflowPagination />
      </Stack>
    </Container>
  );
});

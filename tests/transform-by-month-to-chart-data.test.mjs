import assert from "node:assert/strict";
import test from "node:test";
import { transformByMonthToChartData } from "../src/pages/workflow-monitoring/model/utils/transform-by-month-to-chart-data.ts";

for (const zone of ["UTC", "America/Los_Angeles"]) {
  test(`chart labels preserve the calendar month in ${zone}`, (t) => {
    const originalZone = process.env.TZ;
    t.after(() => {
      if (originalZone === undefined) delete process.env.TZ;
      else process.env.TZ = originalZone;
    });
    process.env.TZ = zone;

    const data = transformByMonthToChartData(
      [
        { month: "2025-01", backlog: 0, in_progress: 0, done: 1, total: 1 },
        { month: "2025-07", backlog: 0, in_progress: 0, done: 1, total: 1 },
      ],
      2,
    );

    assert.deepEqual(data.map((item) => item.name), ["Jan 2025", "Jul 2025"]);
  });
}

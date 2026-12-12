import assert from "node:assert/strict";
import test from "node:test";
import { getTaskPercent } from "../src/pages/workflow-monitoring/model/utils/get-task-percent.ts";

test("negative status counts give zero percent", () => {
  assert.equal(getTaskPercent(10, -1), "0.0");
});

test("status counts above the total give 100 percent", () => {
  assert.equal(getTaskPercent(10, 11), "100.0");
});

test("positive totals yield one decimal place", () => {
  assert.equal(getTaskPercent(3, 2), "66.7");
  assert.equal(getTaskPercent(10, 5), "50.0");
});

test("a zero total yields zero without a decimal place", () => {
  assert.equal(getTaskPercent(0, 0), "0");
});

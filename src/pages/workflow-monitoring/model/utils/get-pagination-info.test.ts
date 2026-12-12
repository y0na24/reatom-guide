import { strictEqual } from "node:assert";
import { test } from "node:test";
import { getPaginationInfo } from "./get-pagination-info.ts";

test("an empty list has no tasks regardless of the requested page", () => {
  strictEqual(getPaginationInfo(0, 1, 25), "No tasks");
  strictEqual(getPaginationInfo(0, 3, 25), "No tasks");
});

test("valid pages show the inclusive range and total", () => {
  strictEqual(getPaginationInfo(50, 1, 25), "1–25 of 50");
  strictEqual(getPaginationInfo(50, 2, 25), "26–50 of 50");
  strictEqual(getPaginationInfo(51, 3, 25), "51–51 of 51");
});

test("pages outside a nonempty list have no tasks on that page", () => {
  strictEqual(getPaginationInfo(50, 3, 25), "No tasks on this page");
  strictEqual(getPaginationInfo(26, 3, 25), "No tasks on this page");
  strictEqual(getPaginationInfo(50, 0, 25), "No tasks on this page");
});

import { test } from "node:test";
import assert from "node:assert/strict";
import { monthsBetween } from "../src/utils/period.ts";

test("monthsBetween: 경력 값과 일치", () => {
  assert.equal(monthsBetween("2025.02", "2026.03"), 13); // 1년 1개월
  assert.equal(monthsBetween("2022.07", "2025.02"), 31); // 2년 7개월
  assert.equal(monthsBetween("2026.03", undefined, new Date(2026, 9, 1)), 7); // 2026.10 기준 7개월
});

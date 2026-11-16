import { test } from "node:test";
import assert from "node:assert/strict";
import { maxWindowHeight, placeWindow, uiScale } from "../src/utils/layout.ts";

test("1440×900: 기준 위치 그대로", () => {
  assert.deepEqual(placeWindow("projects", { w: 1440, h: 900 }), { x: 56, y: 48 });
  assert.deepEqual(placeWindow("about", { w: 1440, h: 900 }), { x: 744, y: 196 });
});

test("좁은 화면: 오른쪽 아이콘 줄(144px)을 가리지 않는다", () => {
  for (const w of [768, 1024, 1240]) {
    for (const id of ["projects", "about", "exp", "stack", "info"] as const) {
      const p = placeWindow(id, { w, h: 800 });
      const width = Math.min({ projects: 840, about: 490, exp: 640, stack: 600, info: 392 }[id], w - 144);
      assert.ok(p.x >= 8 && p.x + width <= w - 136, `${id} @${w}: x=${p.x}`);
    }
  }
});

test("넓은 화면: 디자인 배치를 가운데로", () => {
  assert.deepEqual(placeWindow("projects", { w: 2440, h: 900 }), { x: 556, y: 48 });
});

test("uiScale: 1 ~ 1.5", () => {
  assert.equal(uiScale(390, 844), 1);
  assert.equal(uiScale(1440, 900), 1);
  assert.equal(uiScale(1920, 1080), 1.08);
  assert.equal(uiScale(3840, 2160), 1.5);
});

test("maxWindowHeight: Dock 위까지만, 200~640", () => {
  assert.equal(maxWindowHeight(196, { w: 1440, h: 900 }), 620);
  assert.equal(maxWindowHeight(196, { w: 1024, h: 640 }), 360);
  assert.equal(maxWindowHeight(48, { w: 2000, h: 2000 }), 640);
  assert.equal(maxWindowHeight(500, { w: 800, h: 600 }), 200);
});

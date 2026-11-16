import type { WindowId } from "../lib/constants";

export type Pos = { x: number; y: number };
export type Size = { w: number; h: number };

// 데스크톱 기준 화면 크기 (1440×900)
export const DESIGN: Size = { w: 1440, h: 900 };
export const MENUBAR_BOTTOM = 24;
// 오른쪽 데스크톱 아이콘 줄(right 16 + 104) + 여백. desktop.css 의 .win max-width 와 같은 값.
export const ICON_GUTTER = 144;

export const BASE_POS: Record<WindowId, Pos> = {
  projects: { x: 56, y: 48 },
  about: { x: 744, y: 196 },
  exp: { x: 210, y: 150 },
  stack: { x: 330, y: 110 },
  info: { x: 470, y: 84 },
};
// desktop.css 의 .win--* width 와 같은 값
export const WIN_WIDTH: Record<WindowId, number> = { projects: 840, about: 490, exp: 640, stack: 600, info: 392 };

// 큰 화면에서 UI 를 키우는 배율. 1600×1000 까지는 1, 그 이상은 화면에 비례, 최대 1.5배.
export function uiScale(vw: number, vh: number): number {
  return Math.min(1.5, Math.max(1, Math.min(vw / 1600, vh / 1000)));
}

// 창의 처음 위치.
// - 넓은 화면: 디자인(1440×900) 배치를 화면 가운데로 옮긴다
// - 좁은 화면: 오른쪽 아이콘 줄을 가리지 않도록 왼쪽으로 당긴다 (너비는 CSS max-width 가 줄인다)
export function placeWindow(id: WindowId, stage: Size): Pos {
  const offX = Math.max(0, (stage.w - DESIGN.w) / 2);
  const offY = Math.max(0, (stage.h - DESIGN.h) / 2);
  const width = Math.min(WIN_WIDTH[id], stage.w - ICON_GUTTER);
  const maxX = stage.w - ICON_GUTTER - width + 8;
  return {
    x: Math.round(Math.max(8, Math.min(BASE_POS[id].x + offX, maxX))),
    y: Math.round(Math.max(MENUBAR_BOTTOM, BASE_POS[id].y + offY)),
  };
}

// 창 아래가 Dock(높이 약 80px) 뒤로 들어가지 않게. 넘치는 내용은 창 안에서 스크롤된다.
export const DOCK_SPACE = 84;
export function maxWindowHeight(top: number, stage: Size): number {
  return Math.max(200, Math.min(640, stage.h - top - DOCK_SPACE));
}

// 끌어 놓은 창이 화면이 줄어든 뒤에도 타이틀바를 잡을 수 있게
export function keepReachable(p: Pos, stage: Size): Pos {
  return { x: Math.min(p.x, stage.w - 80), y: Math.max(MENUBAR_BOTTOM, Math.min(p.y, stage.h - 60)) };
}

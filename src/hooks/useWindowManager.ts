import { useState, type PointerEvent } from "react";
import type { WindowId } from "../lib/constants";
import type { TrashDrops } from "../lib/motion";
import { keepReachable, MENUBAR_BOTTOM, maxWindowHeight, placeWindow, type Pos, type Size } from "../utils/layout";

interface Options {
  mobile?: boolean; // 창이 화면을 꽉 채우므로(CSS) 위치/드래그를 쓰지 않는다
  stage: Size; // 배율을 뺀 화면 크기
  scale: number; // 드래그 이동량을 배율로 나눈다
}

// 드래그 중 휴지통 위에 있는지: Dock 의 [data-trash] 영역(조금 넓게)과 마우스 위치 비교
const TRASH_SLOP = 8;
function trashRectAt(x: number, y: number) {
  const r = document.querySelector<HTMLElement>("[data-trash]")?.getBoundingClientRect();
  if (!r || r.width === 0) return null; // 모바일에서는 숨겨져 있다
  const hit =
    x >= r.left - TRASH_SLOP && x <= r.right + TRASH_SLOP && y >= r.top - TRASH_SLOP && y <= r.bottom + TRASH_SLOP;
  return hit ? r : null;
}

function without<T>(obj: Partial<Record<WindowId, T>>, id: WindowId) {
  const next = { ...obj };
  delete next[id];
  return next;
}

// z: 열린 창을 뒤 → 앞 순서로. 마지막이 활성 창.
// moved: 사용자가 끌어 놓은 창만 위치를 기억하고, 나머지는 화면 크기에 맞춰 매번 계산한다.
// drops: 휴지통에 버린 창 → 휴지통까지의 거리. 닫힘 애니메이션(AnimatePresence custom)이 읽는다.
export function useWindowManager(initialOpen: WindowId[], { mobile = false, stage, scale }: Options) {
  const [z, setZ] = useState<WindowId[]>(initialOpen);
  const [moved, setMoved] = useState<Partial<Record<WindowId, Pos>>>({});
  const [drops, setDrops] = useState<TrashDrops>({});
  const [trashHover, setTrashHover] = useState(false);
  const [trashFull, setTrashFull] = useState(false);

  const posOf = (id: WindowId) => (moved[id] ? keepReachable(moved[id], stage) : placeWindow(id, stage));
  const toFront = (id: WindowId) => setZ((prev) => (prev.at(-1) === id ? prev : [...prev.filter((k) => k !== id), id]));
  const forgetDrop = (id: WindowId) => setDrops((prev) => without(prev, id));
  const open = (id: WindowId) => {
    forgetDrop(id);
    toFront(id);
  };
  const close = (id: WindowId) => {
    forgetDrop(id);
    setZ((prev) => prev.filter((k) => k !== id));
  };

  const startDrag = (id: WindowId) => (e: PointerEvent<HTMLElement>) => {
    if ((e.target as HTMLElement).closest("button") || e.button !== 0) return;
    e.preventDefault();
    toFront(id);
    const win = (e.currentTarget as HTMLElement).closest(".win");
    const origin = posOf(id);
    const { clientX: sx, clientY: sy } = e;

    const move = (ev: globalThis.PointerEvent) => {
      setTrashHover(!!trashRectAt(ev.clientX, ev.clientY));
      setMoved((prev) => ({
        ...prev,
        [id]: {
          x: origin.x + (ev.clientX - sx) / scale,
          y: Math.max(MENUBAR_BOTTOM, origin.y + (ev.clientY - sy) / scale),
        },
      }));
    };
    const up = (ev: globalThis.PointerEvent) => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      setTrashHover(false);
      const trash = trashRectAt(ev.clientX, ev.clientY);
      if (!trash || !win) return;

      // 창 중심 → 휴지통 중심 (transform 은 배율 안쪽 좌표라 scale 로 나눈다)
      const w = win.getBoundingClientRect();
      const to = {
        x: (trash.left + trash.width / 2 - (w.left + w.width / 2)) / scale,
        y: (trash.top + trash.height / 2 - (w.top + w.height / 2)) / scale,
      };
      setDrops((prev) => ({ ...prev, [id]: to }));
      setMoved((prev) => without(prev, id)); // 다시 열면 처음 위치에서
      setZ((prev) => prev.filter((k) => k !== id));
      setTrashFull(true);
    };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
  };

  return {
    isOpen: (id: WindowId) => z.includes(id),
    open,
    close,
    drops,
    trash: { hover: trashHover, full: trashFull },
    // Window 컴포넌트에 그대로 펼쳐 넣는 props
    frame: (id: WindowId) => {
      const zIndex = 10 + z.indexOf(id);
      const p = posOf(id);
      return {
        winId: id,
        active: z.at(-1) === id,
        style: mobile ? { zIndex } : { left: p.x, top: p.y, maxHeight: maxWindowHeight(p.y, stage), zIndex },
        onFocus: () => toFront(id),
        onClose: () => close(id),
        onTitlePointerDown: mobile ? undefined : startDrag(id),
      };
    },
  };
}

import type { Transition, Variants } from "framer-motion";
import type { WindowId } from "./constants";

// 휴지통에 버린 창 → 휴지통까지의 거리
export type TrashDrops = Partial<Record<WindowId, { x: number; y: number }>>;

// 창 열기/닫기: .18s ease-out, scale .97 → 1 (닫힐 때는 반대로)
// 휴지통에 버리면 작아지면서 휴지통 쪽으로 빨려 들어간다.
// 닫힌 창은 props 를 더 받을 수 없어서, 거리는 AnimatePresence 의 custom(drops) 으로 받는다.
export const windowVariants = (id?: WindowId): Variants => ({
  initial: { opacity: 0, scale: 0.97 },
  animate: { opacity: 1, scale: 1, x: 0, y: 0, transition: { duration: 0.18, ease: "easeOut" } },
  exit: (drops?: TrashDrops) => {
    const to = id && drops?.[id];
    return to
      ? { ...to, scale: 0.04, opacity: 0, transition: { duration: 0.36, ease: [0.55, 0, 0.85, 0.35] as const } }
      : { opacity: 0, scale: 0.97, transition: { duration: 0.12, ease: "easeIn" } };
  },
});

// Dock 아이콘: 호버 시 6px 위로 (스프링)
export const dockIconVariants: Variants = {
  rest: { y: 0 },
  hover: { y: -6 },
};
export const dockSpring: Transition = { type: "spring", stiffness: 500, damping: 28 };

import { useMemo, type CSSProperties, type PointerEvent, type ReactNode } from "react";
import { m } from "framer-motion";
import { useTranslation } from "react-i18next";
import type { WindowId } from "../lib/constants";
import { windowVariants } from "../lib/motion";

interface WindowProps {
  title: string;
  winId?: WindowId; // 휴지통 닫힘 애니메이션에서 자기 거리를 찾는 데 쓴다
  className?: string; // 창별 크기 (win--projects 등)
  active?: boolean;
  style?: CSSProperties; // 위치/크기/z-index
  status?: ReactNode; // 하단 상태바 (Bar / Statusbar)
  onClose?: () => void;
  onFocus?: () => void;
  onTitlePointerDown?: (e: PointerEvent<HTMLDivElement>) => void; // 드래그 시작
  children: ReactNode;
}

// Bar / Titlebar + 본문 + Bar / Statusbar
export default function Window({
  title,
  winId,
  className = "",
  active = true,
  style,
  status,
  onClose,
  onFocus,
  onTitlePointerDown,
  children,
}: WindowProps) {
  const { t } = useTranslation();
  const variants = useMemo(() => windowVariants(winId), [winId]);

  return (
    <m.section
      className={`win ${className}${active ? " is-active" : ""}`}
      aria-label={title}
      style={style}
      onPointerDown={onFocus}
      variants={variants}
      initial="initial"
      animate="animate"
      exit="exit"
    >
      <div className="win-titlebar" onPointerDown={onTitlePointerDown}>
        <button type="button" className="win-dot win-dot--close" aria-label={t("ui.close")} onClick={onClose} />
        <span className="win-dot win-dot--min" aria-hidden="true" />
        <span className="win-dot win-dot--zoom" aria-hidden="true" />
        <h2 className="win-title">{title}</h2>
      </div>
      {children}
      {status !== undefined && <div className="win-status">{status}</div>}
    </m.section>
  );
}

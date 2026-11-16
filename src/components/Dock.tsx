import { m } from "framer-motion";
import { useTranslation } from "react-i18next";
import { CONTACT, type WindowId } from "../lib/constants";
import { dockIconVariants, dockSpring } from "../lib/motion";
import { CatIcon, DriveIcon, FolderIcon, MailIcon, TrashIcon } from "./icons";

const ITEMS: { id: Exclude<WindowId, "info">; glyph: React.ReactNode }[] = [
  { id: "projects", glyph: <FolderIcon size={46} /> },
  { id: "about", glyph: <CatIcon width={37} height={38} /> },
  { id: "exp", glyph: <FolderIcon size={46} /> },
  { id: "stack", glyph: <DriveIcon size={46} shadow={false} /> },
];

interface DockProps {
  isOpen: (id: WindowId) => boolean;
  onOpen: (id: WindowId) => void;
  trash: { hover: boolean; full: boolean }; // 창을 끌어 휴지통 위에 올렸는지 / 버린 창이 있는지
}

// 버튼이 hover/focus 되면 자식 아이콘(variants)이 같이 올라간다
const lift = { initial: "rest", animate: "rest", whileHover: "hover", whileFocus: "hover" } as const;
const DockIcon = ({ children }: { children: React.ReactNode }) => (
  <m.span className="dock-ic" variants={dockIconVariants} transition={dockSpring}>
    {children}
  </m.span>
);

export default function Dock({ isOpen, onOpen, trash }: DockProps) {
  const { t } = useTranslation();

  return (
    <nav className="dock" aria-label="Dock">
      {ITEMS.map(({ id, glyph }) => (
        <m.button
          key={id}
          type="button"
          className="dock-btn"
          aria-label={t("ui.open") + t(`ui.icon.${id}`)}
          onClick={() => onOpen(id)}
          {...lift}
        >
          <DockIcon>{glyph}</DockIcon>
          <span className={`dock-dot${isOpen(id) ? " is-on" : ""}`} aria-hidden="true" />
        </m.button>
      ))}
      <m.a className="dock-btn" href={CONTACT.email} aria-label={t("ui.mail")} {...lift}>
        <DockIcon>
          <MailIcon size={46} shadow={false} />
        </DockIcon>
        <span className="dock-dot" aria-hidden="true" />
      </m.a>
      <span className="dock-sep" aria-hidden="true" />
      <m.span
        className="dock-trash"
        data-trash=""
        aria-hidden="true"
        animate={{ scale: trash.hover ? 1.15 : 1, y: trash.hover ? -4 : 0 }}
        transition={dockSpring}
      >
        <TrashIcon full={trash.full} />
      </m.span>
    </nav>
  );
}

import type { ReactNode } from "react";

interface DesktopIconProps {
  label: string;
  ariaLabel: string;
  glyph: ReactNode;
  selected?: boolean;
  onSelect?: () => void;
  onOpen?: () => void;
  href?: string; // 있으면 링크 아이콘 (GitHub, 메일)
  className?: string;
}

// Icon / Desktop Item: 한 번 클릭 = 선택, 더블클릭/Enter = 열기
export default function DesktopIcon({
  className = "",
  label,
  ariaLabel,
  glyph,
  selected = false,
  onSelect,
  onOpen,
  href,
}: DesktopIconProps) {
  const body = (
    <>
      <span className="desk-glyph">{glyph}</span>
      <span className="desk-label">{label}</span>
    </>
  );

  if (href) {
    const external = /^https?:\/\//.test(href);
    return (
      <a
        className="desk-icon"
        href={href}
        aria-label={ariaLabel}
        {...(external && { target: "_blank", rel: "noreferrer" })}
      >
        {body}
      </a>
    );
  }

  return (
    <button
      type="button"
      className={`desk-icon ${className}${selected ? " is-selected" : ""}`}
      aria-label={ariaLabel}
      onClick={onSelect}
      onDoubleClick={onOpen}
      onKeyDown={(e) => e.key === "Enter" && onOpen?.()}
    >
      {body}
    </button>
  );
}

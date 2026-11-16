import type { AnchorHTMLAttributes } from "react";

interface AquaLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: "primary" | "secondary"; // Button / Primary | Button / Secondary
}

// 링크가 목적이라 <a>. 외부 주소는 새 탭으로 연다.
export default function AquaLink({ variant = "secondary", className = "", href = "", ...rest }: AquaLinkProps) {
  const external = /^https?:\/\//.test(href);
  return (
    <a
      className={`aqua aqua--${variant} ${className}`}
      href={href}
      {...(external && { target: "_blank", rel: "noreferrer" })}
      {...rest}
    />
  );
}

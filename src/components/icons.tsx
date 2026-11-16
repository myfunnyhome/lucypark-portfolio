import catSrc from "../assets/cat.svg";

// 인라인 SVG 아이콘. 그라데이션 id 는 <SvgDefs /> 를 한 번 렌더해야 쓸 수 있다.
export function SvgDefs() {
  return (
    <svg aria-hidden="true" width="0" height="0" style={{ position: "absolute" }}>
      <defs>
        <linearGradient id="gFb" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#a9d0f8" />
          <stop offset="1" stopColor="#6ea7e4" />
        </linearGradient>
        <linearGradient id="gFf" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#d3e8fd" />
          <stop offset="1" stopColor="#5b9ce6" />
        </linearGradient>
        <linearGradient id="gDr" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f4f4f4" />
          <stop offset="1" stopColor="#a9a9a9" />
        </linearGradient>
        <linearGradient id="gOrb" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8cc2ff" />
          <stop offset=".5" stopColor="#2f7fe6" />
          <stop offset="1" stopColor="#1450b8" />
        </linearGradient>
        <linearGradient id="gTr" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#8f8f8f" />
          <stop offset=".5" stopColor="#e8e8e8" />
          <stop offset="1" stopColor="#8f8f8f" />
        </linearGradient>
      </defs>
    </svg>
  );
}

type SizeProps = { size?: number };

export function OrbIcon() {
  return (
    <svg aria-hidden="true" width="15" height="15" viewBox="0 0 16 16">
      <circle cx="8" cy="8" r="7.2" fill="url(#gOrb)" stroke="#1450b8" strokeWidth=".8" />
      <ellipse cx="8" cy="4.6" rx="5" ry="3" fill="#ffffff" fillOpacity=".45" />
    </svg>
  );
}

export function FolderIcon({ size = 56 }: SizeProps) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 64 64">
      <path d="M6 17 q0-4 4-4 h15 l5 5 h24 q4 0 4 4 v27 q0 4-4 4 H10 q-4 0-4-4z" fill="url(#gFb)" stroke="#4a7db6" />
      <path d="M6 25 h52 v25 q0 4-4 4 H10 q-4 0-4-4z" fill="url(#gFf)" stroke="#3d72ae" />
      <path d="M8.5 26.5 h47" stroke="#ffffff" strokeOpacity=".7" strokeWidth="1.4" />
    </svg>
  );
}

export function DriveIcon({ size = 56, shadow = true }: SizeProps & { shadow?: boolean }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 64 64">
      {shadow && <ellipse cx="32" cy="52" rx="24" ry="4" fill="#000" fillOpacity=".25" />}
      <rect x="6" y="20" width="52" height="28" rx="6" fill="url(#gDr)" stroke="#6a6a6a" />
      <rect x="8" y="22" width="48" height="9" rx="4" fill="#ffffff" fillOpacity=".55" />
      <rect x="12" y="38" width="24" height="3" rx="1.5" fill="#707070" />
      <circle cx="49" cy="39.5" r="2.6" fill="#46d246" stroke="#2b8f2b" strokeWidth=".6" />
    </svg>
  );
}

export function CatIcon({ width, height, alt = "" }: { width: number; height: number; alt?: string }) {
  return <img className="cat-img" src={catSrc} alt={alt} width={width} height={height} />;
}

// 프로젝트 창 안의 평면 폴더 / 문서 / 사이트 아이콘
export function FlatFolderIcon() {
  return (
    <svg className="thumb-svg" aria-hidden="true" width="58" height="58" viewBox="0 0 64 64">
      <path d="M8 16 q0-3 3-3 h14 l5 5 h25 q3 0 3 3 v29 q0 3-3 3 H11 q-3 0-3-3z" fill="#7fb6f2" />
      <path d="M8 25 h48 v23 q0 3-3 3 H11 q-3 0-3-3z" fill="#a9d3fb" />
    </svg>
  );
}

function Paper({ children }: { children: React.ReactNode }) {
  return (
    <svg className="thumb-svg" aria-hidden="true" width="58" height="58" viewBox="0 0 64 64">
      <path d="M17 6h22l10 10v40a2 2 0 0 1-2 2H17a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z" fill="#ffffff" stroke="#c4cad5" />
      <path d="M39 6v10h10" fill="#eceff4" stroke="#c4cad5" />
      {children}
    </svg>
  );
}

export function DocIcon() {
  return (
    <Paper>
      <path d="M22 28h20M22 34h20M22 40h13" stroke="#d3d8e1" strokeWidth="2" strokeLinecap="round" />
    </Paper>
  );
}

export function SiteIcon() {
  return (
    <Paper>
      <g fill="none" stroke="#6f8fb8" strokeWidth="1.8">
        <circle cx="32" cy="38" r="10" />
        <ellipse cx="32" cy="38" rx="4.2" ry="10" />
        <path d="M22 38h20" />
      </g>
    </Paper>
  );
}

export function SideFolderIcon() {
  return (
    <svg aria-hidden="true" width="15" height="13" viewBox="0 0 15 13">
      <path
        d="M0.5 2.5 q0-1.5 1.5-1.5 h3.5 l1.4 1.5 h6.1 q1.5 0 1.5 1.5 v6 q0 1.5-1.5 1.5 H2 q-1.5 0-1.5-1.5z"
        fill="#79aeea"
        stroke="#3f72ad"
        strokeWidth=".8"
      />
    </svg>
  );
}

export function GitHubIcon() {
  return (
    <svg aria-hidden="true" width="56" height="56" viewBox="0 0 64 64">
      <rect x="6" y="6" width="52" height="52" rx="12" fill="#2b3137" stroke="#111" />
      <rect x="8" y="8" width="48" height="20" rx="10" fill="#ffffff" fillOpacity=".14" />
      <path
        fill="#ffffff"
        fillRule="evenodd"
        transform="translate(14 14) scale(.72)"
        d="M0,25.00 C0,36.04 7.16,45.41 17.09,48.72 C18.34,48.95 18.80,48.17 18.80,47.51 C18.80,46.92 18.78,45.35 18.76,43.26 C11.81,44.77 10.34,39.91 10.34,39.91 C9.21,37.02 7.57,36.25 7.57,36.25 C5.30,34.70 7.74,34.73 7.74,34.73 C10.25,34.91 11.57,37.31 11.57,37.31 C13.80,41.13 17.42,40.03 18.84,39.39 C19.07,37.77 19.72,36.67 20.43,36.04 C14.88,35.41 9.04,33.27 9.04,23.69 C9.04,20.96 10.02,18.73 11.62,16.98 C11.36,16.35 10.50,13.80 11.86,10.36 C11.86,10.36 13.96,9.69 18.74,12.93 C20.73,12.37 22.87,12.09 25.00,12.08 C27.12,12.09 29.26,12.37 31.25,12.93 C36.03,9.69 38.12,10.36 38.12,10.36 C39.49,13.80 38.63,16.35 38.37,16.98 C39.97,18.73 40.94,20.96 40.94,23.69 C40.94,33.29 35.10,35.41 29.53,36.02 C30.42,36.80 31.22,38.32 31.22,40.65 C31.22,44.00 31.19,46.69 31.19,47.51 C31.19,48.18 31.64,48.96 32.91,48.72 C42.84,45.40 50,36.04 50,25.00 C50,11.19 38.80,0 24.99,0 C11.19,0 0,11.19 0,25.00 Z"
      />
    </svg>
  );
}

export function MailIcon({ size = 56, shadow = true }: SizeProps & { shadow?: boolean }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 64 64">
      {shadow && <ellipse cx="32" cy="52" rx="24" ry="3.5" fill="#000" fillOpacity=".22" />}
      <rect x="6" y="15" width="52" height="35" rx="3" fill="#ffffff" stroke="#b7bdc8" />
      <path d="M7 17 L32 36 L57 17" fill="none" stroke="#b7bdc8" strokeWidth="1.4" />
    </svg>
  );
}

// full: 버린 창이 있으면 테두리 위로 종이가 삐져나온 "찬 휴지통"
export function TrashIcon({ full = false }: { full?: boolean }) {
  return (
    <svg aria-hidden="true" width="42" height="48" viewBox="0 0 42 48">
      <ellipse cx="21" cy="44" rx="14" ry="2.6" fill="#000" fillOpacity=".2" />
      <path d="M8 12 H34 L32 42 Q31.5 44 29.5 44 H12.5 Q10.5 44 10 42 Z" fill="url(#gTr)" stroke="#6d6d6d" />
      <path d="M15 16 V40 M21 16 V40 M27 16 V40" stroke="#6d6d6d" strokeOpacity=".6" strokeWidth="1" />
      {full && (
        <g strokeLinejoin="round">
          {/* 파란 문서 */}
          <path d="M15 10 L17.2 2.8 L25 4.2 L23.6 10 Z" fill="#cfe0f7" stroke="#7d93b5" strokeWidth=".8" />
          {/* 기울어진 종이 + 글줄 */}
          <path d="M21 10 L24.4 0.8 L33 3 L30.6 10 Z" fill="#ffffff" stroke="#9aa3b0" strokeWidth=".8" />
          <path d="M25 4 L30.6 5.4 M24.3 6 L29.9 7.4" stroke="#c4cad5" strokeWidth=".8" />
          {/* 구겨진 종이 뭉치 */}
          <path
            d="M8.6 10 L9.4 5.6 L12.4 2.6 L16.4 2.2 L19.2 4.4 L19.4 8 L17.6 10 Z"
            fill="#f6f6f6"
            stroke="#9aa3b0"
            strokeWidth=".8"
          />
          <path
            d="M11 6.2 L13.6 5 L15.2 7.2 M14.4 3.4 L16 5.4 L18.2 5.2"
            fill="none"
            stroke="#b9c0cb"
            strokeWidth=".7"
          />
        </g>
      )}
      <rect x="6" y="8" width="30" height="5" rx="2.5" fill="#d7d7d7" stroke="#6d6d6d" />
    </svg>
  );
}

export function ChevronIcon({ dir }: { dir: "left" | "right" }) {
  return (
    <svg aria-hidden="true" width="9" height="10" viewBox="0 0 9 10">
      <path d={dir === "left" ? "M7 1 L2 5 L7 9Z" : "M2 1 L7 5 L2 9Z"} fill="#333" />
    </svg>
  );
}

export function GridIcon() {
  return (
    <svg aria-hidden="true" width="14" height="12" viewBox="0 0 14 12">
      <rect x="0" y="0" width="5" height="5" rx="1" fill="#333" />
      <rect x="8" y="0" width="5" height="5" rx="1" fill="#333" />
      <rect x="0" y="7" width="5" height="5" rx="1" fill="#333" />
      <rect x="8" y="7" width="5" height="5" rx="1" fill="#333" />
    </svg>
  );
}

export function ListIcon() {
  return (
    <svg aria-hidden="true" width="14" height="12" viewBox="0 0 14 12">
      <rect x="0" y="0" width="14" height="2.4" rx="1" fill="#333" />
      <rect x="0" y="4.8" width="14" height="2.4" rx="1" fill="#333" />
      <rect x="0" y="9.6" width="14" height="2.4" rx="1" fill="#333" />
    </svg>
  );
}

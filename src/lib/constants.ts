import snackLogo from "../assets/logos/snack.png";
import favoritePhotoLogo from "../assets/logos/favorite-photo.png";
import studyForestLogo from "../assets/logos/study-forest.png";
import sharksLogo from "../assets/logos/sharks.png";
import type ko from "../locales/ko.json";

// 번역하지 않는 값(분류, 기술명, URL)만 둔다. 이름/설명 문구는 locales/*.json 의 projects.<id>.* 키.

export type Category = "team" | "personal" | "shopify";
export type Company = "herma" | "concentrix" | "cbt300";
export type Badge = "fullstack" | "backend" | "wip" | "shopify";
export type LinkKind = "githubFe" | "githubBe" | "play" | "site";

export type ProjectId = keyof typeof ko.projects;

export interface Project {
  id: ProjectId;
  category: Category;
  company?: Company; // category === "shopify" 일 때만, 없으면 회사 미지정
  badge: Badge;
  logo?: string;
  isFolder?: boolean; // 참여 프로젝트 모음 (participants 는 locale 에 있음)
  weeks?: number;
  period?: string; // 팀 프로젝트만. Shopify 는 COMPANIES 의 기간을 따른다
  tech?: string[];
  links?: { kind: LinkKind; url: string }[];
}

// to 가 없으면 "현재"(ui.now). 역할/근무기간 문구는 locale 의 exp.<company>.*
export const COMPANIES: Record<Company, { name: string; from: string; to?: string }> = {
  herma: { name: "Herma Studio", from: "2026.03" },
  concentrix: { name: "Concentrix", from: "2025.02", to: "2026.03" },
  cbt300: { name: "300cbt", from: "2022.07", to: "2025.02" },
};

export const STACK: { label: string; items: string[] }[] = [
  { label: "Frontend", items: ["JavaScript", "TypeScript", "React", "Next.js", "TanStack Query", "Zod"] },
  { label: "Backend", items: ["Node.js", "Express", "PostgreSQL", "Prisma", "Zod", "RESTful API"] },
  { label: "Cloud & DevOps", items: ["AWS (EC2, RDS)", "Nginx", "PM2", "GitHub Actions (CI/CD)"] },
  { label: "Shopify", items: ["Liquid", "Shopify CLI", "Storefront API", "Admin API", "Polaris", "React Router"] },
  { label: "Testing", items: ["Jest", "Supertest"] },
  { label: "Tools", items: ["Git", "GitHub", "Jira"] },
];

const shopify = (id: ProjectId, company: Company | undefined, url?: string, extra: Partial<Project> = {}): Project => ({
  id,
  category: "shopify",
  company,
  badge: "shopify",
  tech: ["Liquid"],
  links: url ? [{ kind: "site", url }] : undefined,
  ...extra,
});

export const PROJECTS: Project[] = [
  // 팀 프로젝트
  {
    id: "snack",
    logo: snackLogo,
    category: "team",
    badge: "fullstack",
    period: "2026.08.26 - 10.16",
    weeks: 7,
    tech: [
      "Next.js",
      "TypeScript",
      "Express 5",
      "Prisma 7",
      "PostgreSQL",
      "Zod",
      "AWS EC2",
      "RDS",
      "S3",
      "Nginx",
      "PM2",
      "GitHub Actions",
    ],
    links: [
      { kind: "githubFe", url: "https://github.com/myfunnyhome/13-2-snack-fe" },
      { kind: "githubBe", url: "https://github.com/myfunnyhome/13-2-snack-be" },
    ],
  },
  {
    id: "favoritePhoto",
    logo: favoritePhotoLogo,
    category: "team",
    badge: "backend",
    period: "2026.07.09 - 07.31",
    weeks: 3,
    tech: ["Next.js", "Express", "PostgreSQL", "Multer", "Vercel", "Render"],
    links: [
      { kind: "githubFe", url: "https://github.com/myfunnyhome/13-favorite-photo-4-FE" },
      { kind: "githubBe", url: "https://github.com/myfunnyhome/13-favorite-photo-4-BE" },
    ],
  },
  {
    id: "studyForest",
    logo: studyForestLogo,
    category: "team",
    badge: "fullstack",
    period: "2026.05.18 - 06.08",
    weeks: 3,
    tech: ["React", "Express", "PostgreSQL", "Prisma", "Netlify", "Render"],
    links: [
      { kind: "githubFe", url: "https://github.com/myfunnyhome/13-study-forest-team2-fe" },
      { kind: "githubBe", url: "https://github.com/myfunnyhome/13-study-forest-team2-be" },
    ],
  },

  // 개인 프로젝트 (모두 WIP)
  {
    id: "sharks",
    logo: sharksLogo,
    category: "personal",
    badge: "wip",
    period: "2026",
    tech: ["React", "TypeScript", "Vite", "Web Audio API", "Service Worker", "Vercel"],
    links: [{ kind: "play", url: "https://sharktyping.lucypark.art" }],
  },
  { id: "manseryeok", category: "personal", badge: "wip", period: "2026" },
  { id: "saju", category: "personal", badge: "wip", period: "2026" },
  { id: "hermaSite", category: "personal", badge: "wip", period: "2026" },

  // Shopify: Herma Studio
  shopify("abib", "herma", "https://en.abib.com"),
  shopify("podl", "herma", "https://podl.us"),
  shopify("mimicri", "herma", "https://mimicri.art"),
  shopify("serumkind", "herma", "https://serumkind.com"),
  shopify("frazile", "herma", "https://frzlbeauty.com"),
  shopify("hermaShopify", "herma", undefined, { isFolder: true, tech: undefined }),

  // Shopify: Concentrix
  shopify("hanyul", "concentrix", "https://int.hanyul.com"),
  shopify("innisfreeJp", "concentrix", "https://www.innisfree.jp"),
  shopify("concentrixShopify", "concentrix", undefined, { isFolder: true, tech: undefined }),

  // Shopify: 300cbt
  shopify("cbt300Site", "cbt300", "https://300cbt.com"),
  shopify("linefriends", "cbt300", "https://linefriendssquare.com"),
  shopify("diorBeauty", "cbt300"),
  shopify("axisY", undefined), // 회사 미지정, 기간 표기 없음
  shopify("wiggleJp", "cbt300"),
  shopify("hjc", "cbt300", "https://hjchelmets.kr"),
  shopify("cbt300Shopify", "cbt300", undefined, { isFolder: true, tech: undefined }),
];

export type WindowId = "projects" | "about" | "exp" | "stack" | "info";

export const CONTACT = {
  github: "https://github.com/myfunnyhome",
  email: "mailto:lucy920815@gmail.com",
  cv: "/resume.pdf", // public/resume.pdf (빌드 시 그대로 복사, 파일명 고정)
  cvFileName: "박지선_이력서.pdf", // 다운로드될 때 저장되는 이름
};

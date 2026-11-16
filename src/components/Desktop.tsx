import { AnimatePresence, domAnimation, LazyMotion, MotionConfig } from "framer-motion";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { MOBILE_QUERY, useMediaQuery } from "../hooks/useMediaQuery";
import { useViewport } from "../hooks/useViewport";
import { useWindowManager } from "../hooks/useWindowManager";
import { CONTACT, type ProjectId, type WindowId } from "../lib/constants";
import { uiScale } from "../utils/layout";
import DesktopIcon from "./DesktopIcon";
import Dock from "./Dock";
import { CatIcon, DriveIcon, FolderIcon, GitHubIcon, MailIcon, SvgDefs } from "./icons";
import Menubar from "./Menubar";
import AboutWindow from "./windows/AboutWindow";
import ExperienceWindow from "./windows/ExperienceWindow";
import InfoWindow from "./windows/InfoWindow";
import ProjectsWindow from "./windows/ProjectsWindow";
import StackWindow from "./windows/StackWindow";

const ICONS: { key: string; win: Exclude<WindowId, "info">; glyph: React.ReactNode; name?: string }[] = [
  { key: "drive", win: "projects", glyph: <DriveIcon />, name: "Lucy's HD" },
  { key: "projects", win: "projects", glyph: <FolderIcon /> },
  { key: "about", win: "about", glyph: <CatIcon width={47} height={49} /> },
  { key: "exp", win: "exp", glyph: <FolderIcon /> },
  { key: "stack", win: "stack", glyph: <FolderIcon /> },
];

export default function Desktop() {
  const { t } = useTranslation();
  const mobile = useMediaQuery(MOBILE_QUERY);
  const vp = useViewport();
  // 큰 화면에서는 .stage 전체를 scale 배로 키운다. stage = 배율을 뺀 실제 배치 공간.
  const scale = uiScale(vp.w, vp.h);
  const stage = { w: vp.w / scale, h: vp.h / scale };
  // 첫 화면: 데스크톱은 프로젝트+소개, 모바일은 프로젝트만
  const wm = useWindowManager(mobile ? ["projects"] : ["projects", "about"], { mobile, stage, scale });
  const [selectedIcon, setSelectedIcon] = useState<string | null>(null);
  const [projectId, setProjectId] = useState<ProjectId | null>(null);

  const openProject = (id: ProjectId) => {
    setProjectId(id);
    wm.open("info");
  };

  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <div className="desktop">
          <div className="stage" style={{ "--ui-scale": scale } as React.CSSProperties}>
            <SvgDefs />
            <Menubar />
            <div className="desk-bg" onClick={() => setSelectedIcon(null)} />

            <nav className="desk-icons" aria-label={t("ui.desktopAria")}>
              {ICONS.map((ic) => {
                const name = ic.name ?? t(`ui.icon.${ic.win}`);
                return (
                  <DesktopIcon
                    key={ic.key}
                    className={ic.key === "drive" ? "desk-icon--desktop-only" : undefined}
                    label={name}
                    ariaLabel={t("ui.open") + name}
                    glyph={ic.glyph}
                    selected={selectedIcon === ic.key}
                    onSelect={() => (mobile ? wm.open(ic.win) : setSelectedIcon(ic.key))}
                    onOpen={() => wm.open(ic.win)}
                  />
                );
              })}
              <DesktopIcon label="GitHub" ariaLabel="GitHub" glyph={<GitHubIcon />} href={CONTACT.github} />
              <DesktopIcon
                label={t("ui.mailLabel")}
                ariaLabel={t("ui.mail")}
                glyph={<MailIcon />}
                href={CONTACT.email}
              />
            </nav>

            <AnimatePresence custom={wm.drops}>
              {wm.isOpen("projects") && (
                <ProjectsWindow
                  key="projects"
                  {...wm.frame("projects")}
                  selectedId={wm.isOpen("info") ? projectId : null}
                  onOpenProject={openProject}
                />
              )}
              {wm.isOpen("about") && <AboutWindow key="about" {...wm.frame("about")} />}
              {wm.isOpen("exp") && <ExperienceWindow key="exp" {...wm.frame("exp")} />}
              {wm.isOpen("stack") && <StackWindow key="stack" {...wm.frame("stack")} />}
              {wm.isOpen("info") && projectId && <InfoWindow key="info" projectId={projectId} {...wm.frame("info")} />}
            </AnimatePresence>

            <Dock isOpen={wm.isOpen} onOpen={wm.open} trash={wm.trash} />
          </div>
        </div>
      </MotionConfig>
    </LazyMotion>
  );
}

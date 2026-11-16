import { useTranslation } from "react-i18next";
import type { Project } from "../lib/constants";
import { DocIcon, FlatFolderIcon, SiteIcon } from "./icons";

interface ProjectItemProps {
  project: Project;
  selected?: boolean;
  onOpen: () => void;
}

export function ProjectThumb({ project }: { project: Project }) {
  if (project.logo) return <img className="thumb-logo" src={project.logo} alt="" />;
  if (project.isFolder) return <FlatFolderIcon />;
  if (project.category === "shopify") return <SiteIcon />;
  return <DocIcon />;
}

// Item / Project (Logo | WIP | Shopify)
export default function ProjectItem({ project, selected = false, onOpen }: ProjectItemProps) {
  const { t } = useTranslation();
  const name = t(`projects.${project.id}.name`);
  const tagClass = project.badge === "wip" ? "tag--wip" : project.badge === "shopify" ? "tag--shopify" : "tag--role";

  return (
    <li className="proj-li">
      <button type="button" className={`proj-item${selected ? " is-selected" : ""}`} aria-label={name} onClick={onOpen}>
        <span className="proj-thumb">
          <ProjectThumb project={project} />
          <span className={`tag ${tagClass}`}>{t(`badge.${project.badge}`)}</span>
        </span>
        <span className="proj-label">{name}</span>
      </button>
    </li>
  );
}

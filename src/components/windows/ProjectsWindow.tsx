import { useState } from "react";
import { useTranslation } from "react-i18next";
import { useProjectPeriod } from "../../hooks/useProjectPeriod";
import { PROJECTS, type ProjectId } from "../../lib/constants";
import { inPlace, type Place } from "../../utils/projects";
import ProjectItem from "../ProjectItem";
import Sidebar from "../Sidebar";
import Toolbar, { type ViewMode } from "../Toolbar";
import Window from "../Window";

type WindowFrameProps = Omit<React.ComponentProps<typeof Window>, "title" | "children" | "status">;

interface ProjectsWindowProps extends WindowFrameProps {
  selectedId?: ProjectId | null;
  onOpenProject: (id: ProjectId) => void;
}

export default function ProjectsWindow({ selectedId, onOpenProject, ...frame }: ProjectsWindowProps) {
  const { t } = useTranslation();
  const period = useProjectPeriod();
  const [place, setPlace] = useState<Place>("all");
  const [view, setView] = useState<ViewMode>("icon");
  const [query, setQuery] = useState("");

  const q = query.trim().toLowerCase();
  const shown = PROJECTS.filter(
    (p) => inPlace(p, place) && (!q || t(`projects.${p.id}.name`).toLowerCase().includes(q)),
  );

  return (
    <Window
      title={t("ui.projTitle")}
      status={t("ui.itemCount", { count: shown.length })}
      className="win--projects"
      {...frame}
    >
      <Toolbar view={view} onViewChange={setView} query={query} onQueryChange={setQuery} />
      <div className="proj-body">
        <Sidebar place={place} onPlaceChange={setPlace} />
        <div className="proj-main aqua-scroll">
          {shown.length === 0 && <p className="proj-empty">{t("ui.empty")}</p>}
          {shown.length > 0 && view === "icon" && (
            <ul className="proj-grid">
              {shown.map((p) => (
                <ProjectItem key={p.id} project={p} selected={selectedId === p.id} onOpen={() => onOpenProject(p.id)} />
              ))}
            </ul>
          )}
          {shown.length > 0 && view === "list" && (
            <>
              <div className="list-head">
                <span>{t("ui.colName")}</span>
                <span>{t("ui.colKind")}</span>
                <span>{t("ui.colWhen")}</span>
              </div>
              <ul className="list-body">
                {shown.map((p) => (
                  <li key={p.id}>
                    <button type="button" className="list-row" onClick={() => onOpenProject(p.id)}>
                      <span className="ellipsis list-name">{t(`projects.${p.id}.name`)}</span>
                      <span className="ellipsis">{t(`ui.kind.${p.category}`)}</span>
                      <span className="ellipsis tabular">{period(p)}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
      </div>
    </Window>
  );
}

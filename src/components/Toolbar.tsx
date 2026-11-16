import { useTranslation } from "react-i18next";
import { ChevronIcon, GridIcon, ListIcon } from "./icons";

export type ViewMode = "icon" | "list";

interface ToolbarProps {
  view: ViewMode;
  onViewChange: (v: ViewMode) => void;
  query: string;
  onQueryChange: (q: string) => void;
}

// Bar / Toolbar = 뒤로/앞으로(장식) + Segmented / View + Field / Search
export default function Toolbar({ view, onViewChange, query, onQueryChange }: ToolbarProps) {
  const { t } = useTranslation();

  return (
    <div className="toolbar">
      <div className="toolbar-left">
        <div className="nav-seg" aria-hidden="true">
          <span>
            <ChevronIcon dir="left" />
          </span>
          <span>
            <ChevronIcon dir="right" />
          </span>
        </div>
        <div className="seg" role="group" aria-label={t("ui.viewAria")}>
          <button
            type="button"
            aria-pressed={view === "icon"}
            aria-label={t("ui.iconView")}
            onClick={() => onViewChange("icon")}
          >
            <GridIcon />
          </button>
          <button
            type="button"
            aria-pressed={view === "list"}
            aria-label={t("ui.listView")}
            onClick={() => onViewChange("list")}
          >
            <ListIcon />
          </button>
        </div>
      </div>
      <input
        type="search"
        className="search"
        value={query}
        onChange={(e) => onQueryChange(e.target.value)}
        placeholder={t("ui.searchPh")}
        aria-label={t("ui.searchPh")}
      />
    </div>
  );
}

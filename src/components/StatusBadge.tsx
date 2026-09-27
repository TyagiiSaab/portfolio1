import { STATUS_LABEL, type ProjectStatus } from "../data/projects";
import "./StatusBadge.css";

export function StatusBadge({ status }: { status: ProjectStatus }) {
  return (
    <span className={`status status-${status}`}>
      <span className="status-dot" aria-hidden="true" />
      {STATUS_LABEL[status]}
    </span>
  );
}

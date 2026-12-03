import type { ReactNode } from "react";
import { useI18n } from "../i18n";

const Icon = {
  Back: () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M19 12H5M12 19l-7-7 7-7" />
    </svg>
  ),
};

export function ProjectShell({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle: string;
  children: ReactNode;
}) {
  const { tr } = useI18n();
  return (
    <div className="project-page">
      <div className="project-page-head">
        <div className="container">
          <a href="#projects" className="project-page-back">
            <Icon.Back />
            <span>{tr("shell.back")}</span>
          </a>
          <h1 className="project-page-title">{title}</h1>
          <p className="project-page-sub">{subtitle}</p>
        </div>
      </div>
      <div className="project-page-body">{children}</div>
    </div>
  );
}

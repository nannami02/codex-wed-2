import type { Project } from "../lib/content";

export function ProjectArt({ project }: { project: Project }) {
  return <div className={`project-art art-${project.artwork}`} role="img" aria-label={project.imageAlt}>
    <div className="art-shapes" aria-hidden="true">
      {Array.from({ length: project.artwork === "grid" ? 12 : 7 }, (_, i) => <i key={i} style={{ "--i": i } as React.CSSProperties} />)}
    </div>
    <span className="art-caption" aria-hidden="true">NAMI / STUDIES</span>
  </div>;
}

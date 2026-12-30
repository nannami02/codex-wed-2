import Link from "next/link";
import Image from "next/image";
import type { Project } from "../lib/content";

export function ProjectCard({ project, featured = false }: { project: Project; featured?: boolean }) {
  return <Link className={featured ? "project-card featured" : "project-card"} href={`/projects/${project.slug}`}>
    {project.image && <div className="project-image"><Image src={project.image} alt={project.imageAlt} fill priority={featured} sizes={featured ? "100vw" : "(max-width: 760px) 100vw, 50vw"} /></div>}
    <div className="project-caption"><div><p className="section-label">{project.category}</p><h3>{project.title}</h3><p>{project.summary}</p></div><span className="project-arrow" aria-hidden="true">↗</span></div>
  </Link>;
}

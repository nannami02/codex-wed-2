import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { projects } from "../../../lib/content";

export function generateStaticParams() { return projects.map(({ slug }) => ({ slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find(p => p.slug === slug);
  return project ? {
    title: project.title,
    description: project.summary,
    openGraph: { title: project.title, description: project.summary, ...(project.image ? { images: [{ url: project.image, alt: project.imageAlt }] } : {}) },
  } : { title: "프로젝트 없음" };
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const index = projects.findIndex(p => p.slug === slug);
  const project = projects[index];
  if (!project) notFound();
  const previous = projects[index - 1];
  const next = projects[index + 1];
  return <main id="main" className="detail-page content-wrap">
    <Link href="/#done" className="back-link">← Selected work</Link>
    <div className="detail-heading">
      <p className="section-label"><span className="label-dot" /> PROJECT / {project.category}</p>
      <h1>{project.title}<span>.</span></h1>
      <p className="detail-summary">{project.summary}</p>
    </div>
    {project.image && <div className="detail-hero-image"><Image src={project.image} alt={project.imageAlt} fill priority sizes="(max-width: 760px) 100vw, 90vw" /></div>}
    <div className="detail-overview">
      {[["Overview", project.background], ["Role", project.role], ["Process", project.process], ["Tools", project.tools], ["Outcome", project.outcome]].filter(([, value]) => value).map(([label, value]) =>
        <section className="detail-entry" key={label}><h2>{label}</h2><p>{value}</p></section>
      )}
    </div>
    {project.gallery?.map((image, i) => <figure className="gallery-figure" key={image.src + i}>
      <Image src={image.src} alt={image.alt} width={image.width} height={image.height} sizes="(max-width: 760px) 100vw, 90vw" />
      {image.caption && <figcaption>{image.caption}</figcaption>}
    </figure>)}
    {project.externalUrl && <a className="inline-link" href={project.externalUrl} target="_blank" rel="noreferrer">작업 링크 ↗</a>}
    {(previous || next) && <nav className="project-pagination" aria-label="프로젝트 이동">
      {previous && <Link href={`/projects/${previous.slug}`}>← {previous.title}</Link>}
      {next && <Link href={`/projects/${next.slug}`}>{next.title} →</Link>}
    </nav>}
  </main>;
}

import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { projects } from "../../../lib/content";

export function generateStaticParams() { return projects.map(({ slug }) => ({ slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find(p => p.slug === slug);
  return project ? { title: project.title, description: project.summary, openGraph: { title: project.title, description: project.summary } } : { title: "프로젝트 없음" };
}
export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = projects.find(p => p.slug === slug);
  if (!project) notFound();
  return <main id="main" className="wrap detail-page">
    <Link href="/#portfolio" className="back-link">← PORTFOLIO</Link>
    <p className="eyebrow">{project.category}</p><h1>{project.title}<span>.</span></h1><p>{project.summary}</p>
    {project.image && <Image src={project.image} alt={project.imageAlt} width={1000} height={600} />}
    <div className="info-panel">{[["프로젝트 배경", project.background], ["담당 역할", project.role], ["작업 과정", project.process], ["사용 도구", project.tools], ["주요 결과물", project.outcome]].filter(([, value]) => value).map(([label, value]) => <section key={label}><h2>{label}</h2><p>{value}</p></section>)}
      {project.externalUrl && <a className="text-link" href={project.externalUrl} target="_blank" rel="noreferrer">작업 링크 ↗</a>}
    </div>
  </main>;
}


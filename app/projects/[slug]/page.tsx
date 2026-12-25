import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "../../../lib/content";
import { ProjectArt } from "../../../components/project-art";
import { InquiryButton } from "../../../components/site-shell";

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
  return <main id="top" className="wrap detail-page">
    <Link href="/#done" className="back-link">← 프로젝트 목록</Link>
    <div className="detail-heading"><span className="eyebrow"><span className="blue-dot" /> {project.category} / {project.year}</span><h1>{project.title}<span className="period">.</span></h1><p className="lead">{project.summary}</p><p className="sample-note">예시 프로젝트</p></div>
    <ProjectArt project={project} />
    <div className="detail-content">
      <div><span className="eyebrow">PROJECT DETAILS</span><h2>Overview<span className="period">.</span></h2></div>
      <div className="section-body">
        {[["프로젝트 배경", project.background], ["담당 역할", project.role], ["작업 과정", project.process], ["사용 도구", project.tools], ["주요 결과물", project.outcome]].map(([label, value]) => <section key={label}><h3>{label}</h3><p>{value}</p></section>)}
        <InquiryButton>프로젝트 문의 ↗</InquiryButton>
      </div>
    </div>
  </main>;
}

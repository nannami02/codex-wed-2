import Link from "next/link";
import Image from "next/image";
import { InquiryButton } from "../components/site-shell";
import { ProjectArt } from "../components/project-art";
import { education, experiences, profile, projects, strengths } from "../lib/content";

export default function Home() {
  return <main id="top">
    <section className="hero wrap" aria-labelledby="hero-title">
      <div className="hero-copy">
        <div className="eyebrow hero-kicker"><span className="blue-dot" /> NAMI / DESIGN PORTFOLIO</div>
        <h1 id="hero-title">Design with<br /><span>intention.</span></h1>
        <p className="hero-description">{profile.intro}</p>
        <div className="hero-actions">
          <Link href="#done" className="button button-dark">프로젝트 보기 <span aria-hidden="true">↗</span></Link>
          <InquiryButton className="button button-outline">문의하기 <span aria-hidden="true">↗</span></InquiryButton>
        </div>
      </div>
      <div className="hero-art">
        <Image src="/form-study.svg" alt="푸른 배경 위에 입체적으로 얽힌 은빛 곡선의 조형 연구" fill priority unoptimized sizes="(max-width: 800px) 100vw, 50vw" />
        <div className="art-label art-label-top"><span>FORM STUDY</span><span>001 / 003</span></div>
        <div className="art-label art-label-bottom"><span>FIG. 01</span><span>SPATIAL FORM</span></div>
      </div>
    </section>
    <div className="hero-index wrap"><span>PORTFOLIO INDEX</span><a href="#done">SCROLL TO EXPLORE <span aria-hidden="true">↓</span></a></div>
    <section id="done" className="section wrap work-section">
      <div className="section-heading">
        <div><span className="eyebrow"><span className="blue-dot" /> DONE</span><h2>Selected work<span className="period">.</span></h2></div>
        <p>문제에서 결과까지, 디자인으로 풀어낸 작업을 살펴보세요.</p>
      </div>
      <p className="sample-note">아래 프로젝트는 포트폴리오 구성을 위한 예시입니다.</p>
      <div className="project-grid">{projects.map((project, index) => <Link key={project.slug} href={`/projects/${project.slug}`} className="project-card">
        <ProjectArt project={project} />
        <div className="card-meta"><span>{project.category}</span><span>0{index + 1} / {project.year}</span></div>
        <div className="card-title"><h3>{project.title}</h3><span aria-hidden="true">↗</span></div>
        <p>{project.summary}</p>
      </Link>)}</div>
    </section>
    <section id="who" className="section section-tint"><div className="wrap split-section">
      <div><span className="eyebrow"><span className="blue-dot" /> WHO</span><h2>About NAMI<span className="period">.</span></h2></div>
      <div className="section-body"><p className="lead">{profile.title}</p><p>{profile.intro}</p><p>사용자와 맥락을 이해하는 것에서 출발해, 명확하고 일관된 경험을 만드는 데 관심이 있습니다.</p></div>
    </div></section>
    <section id="good" className="section wrap">
      <div className="section-heading"><div><span className="eyebrow"><span className="blue-dot" /> GOOD</span><h2>Strengths<span className="period">.</span></h2></div></div>
      <div className="strength-grid">{strengths.map((item, i) => <article className="strength-card" key={item.title}><span className="eyebrow">0{i + 1}</span><h3>{item.title}</h3><p>{item.description}</p><small>{item.tools}</small></article>)}</div>
    </section>
    <section id="have-been" className="section section-tint"><div className="wrap split-section">
      <div><span className="eyebrow"><span className="blue-dot" /> HAVE BEEN</span><h2>Experience<span className="period">.</span></h2></div>
      <div className="section-body"><h3>경력</h3>{experiences.length ? experiences.map(x => <article key={x.title + x.period}><h4>{x.title} · {x.organization}</h4><p>{x.period} · {x.description}</p></article>) : <p>경력 정보가 준비 중입니다.</p>}
        <h3>교육 및 활동</h3>{education.length ? education.map(x => <p key={x.title}>{x.title} · {x.organization} · {x.period}</p>) : <p>교육 및 활동 정보가 준비 중입니다.</p>}
        {profile.resumeUrl ? <div className="hero-actions"><a className="button button-outline" href={profile.resumeUrl} target="_blank" rel="noreferrer">이력서 보기 ↗</a><a className="button button-outline" href={profile.resumeUrl} download>PDF 다운로드 ↓</a></div> : <p className="muted">이력서 PDF는 등록 후 제공됩니다.</p>}
      </div>
    </div></section>
    <section id="contact" className="section wrap split-section contact-section">
      <div><span className="eyebrow"><span className="blue-dot" /> CONTACT</span><h2>Let’s connect<span className="period">.</span></h2></div>
      <div className="section-body"><p className="lead">채용 및 협업 문의를 환영합니다.</p><div className="hero-actions"><InquiryButton>문의하기 ↗</InquiryButton>
        {profile.email && <a className="button button-outline" href={`mailto:${profile.email}`}>이메일 ↗</a>}
        {profile.github && <a className="button button-outline" href={profile.github}>GitHub ↗</a>}
        {profile.links.map(link => <a key={link.url} className="button button-outline" href={link.url} target="_blank" rel="noreferrer">{link.label} ↗</a>)}</div></div>
    </section>
  </main>;
}

import { HeroSection } from "../components/hero-section";
import { ProjectCard } from "../components/project-card";
import { Reveal } from "../components/reveal";
import { education, experiences, profile, projects, strengths } from "../lib/content";

export default function Home() {
  return <main id="main">
    <HeroSection />
    <section id="done" className="work-section content-wrap">
      <Reveal><div className="section-heading work-heading">
        <div><p className="section-label"><span className="label-dot" /> DONE / PROJECTS</p><h2>Selected work<span>.</span></h2></div>
        <p className="heading-description">프로젝트의 배경부터 과정과 결과까지.</p>
      </div></Reveal>
      {projects.length ? <div className="project-grid">{projects.map((project, index) => <ProjectCard key={project.slug} project={project} featured={index === 0} />)}</div>
        : <p className="empty-work">공개된 프로젝트가 아직 없습니다.</p>}
    </section>
    <section id="who" className="editorial-section content-wrap">
      <p className="section-label"><span className="label-dot" /> WHO / ABOUT</p>
      <Reveal><div className="editorial-content"><h2>Who<span>.</span></h2><div><p className="section-lead">{profile.title}</p><p>{profile.intro}</p>{profile.resumeUrl && <a className="inline-link" href={profile.resumeUrl}>이력서 보기 ↗</a>}</div></div></Reveal>
    </section>
    <section id="good" className="editorial-section content-wrap">
      <p className="section-label"><span className="label-dot" /> GOOD / STRENGTHS</p>
      <Reveal><div className="editorial-content"><h2>Good<span>.</span></h2><div>
        {strengths.length ? strengths.map(item => <article className="text-entry" key={item.title}><h3>{item.title}</h3><p>{item.description}</p>{item.tools && <p className="section-label">{item.tools}</p>}</article>) : <p>공개된 역량 정보가 아직 없습니다.</p>}
      </div></div></Reveal>
    </section>
    <section id="have-been" className="editorial-section content-wrap">
      <p className="section-label"><span className="label-dot" /> HAVE BEEN / EXPERIENCE</p>
      <Reveal><div className="editorial-content"><h2>Have been<span>.</span></h2><div>
        {experiences.length ? experiences.map(x => <article className="text-entry" key={x.title + x.period}><h3>{x.title} · {x.organization}</h3><p>{x.period} — {x.description}</p></article>) : null}
        {education.map(x => <article className="text-entry" key={x.title + x.period}><h3>{x.title} · {x.organization}</h3><p>{x.period}</p></article>)}
        {!experiences.length && !education.length && <p>공개된 경력과 교육 정보가 아직 없습니다.</p>}
      </div></div></Reveal>
    </section>
    <section id="contact" className="contact-section">
      <div className="content-wrap"><p className="section-label"><span className="label-dot" /> CONTACT / GET IN TOUCH</p><h2>Contact<span>.</span></h2>
        <div className="contact-links">{profile.email ? <a href={`mailto:${profile.email}`}>{profile.email} ↗</a> : <p>이메일 연락처는 아직 등록되지 않았습니다.</p>}
          {profile.links.map(link => <a key={link.url} href={link.url} target="_blank" rel="noreferrer">{link.label} · {link.description} ↗</a>)}</div>
      </div>
    </section>
  </main>;
}

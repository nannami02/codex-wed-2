import Link from "next/link";
import Image from "next/image";
import { BioLinks } from "../components/bio-links";
import { PixelAvatar } from "../components/pixel-avatar";
import { PixelIcon } from "../components/pixel-icon";
import { education, experiences, profile, projects } from "../lib/content";

export default function Home() {
  return <main id="main" className="bio-page">
    <section className="bio-profile" aria-labelledby="profile-title">
      <div className="avatar-frame">
        <PixelAvatar />
        <span className="avatar-spark" aria-hidden="true"><PixelIcon name="star" /></span>
      </div>
      <h1 id="profile-title">HELLO, I’M NAMI!</h1>
      <p className="bio-role"><span aria-hidden="true" /> VISUAL DESIGNER</p>
      <p className="bio-tagline">디자인과 크리에이티브 작업을 모아 소개해요.</p>
    </section>
    <BioLinks />
    {projects.length > 0 && <section id="portfolio" className="bio-section">
      <h2>Portfolio<span aria-hidden="true">.</span></h2>
      <div className="project-list">{projects.map(project => <Link className="project-card" key={project.slug} href={`/projects/${project.slug}`}>
        {project.image && <Image src={project.image} alt={project.imageAlt} width={640} height={400} />}
        <div><h3>{project.title} <span aria-hidden="true">↗</span></h3><p>{project.summary}</p></div>
      </Link>)}</div>
    </section>}
    <section id="about" className="bio-section about-section">
      <h2>About me<span aria-hidden="true">.</span></h2>
      <p>{profile.intro}</p>
      {experiences.length > 0 && <div className="bio-history"><h3>경력</h3>{experiences.map(x => <p key={x.title + x.period}>{x.title} · {x.organization} · {x.period} — {x.description}</p>)}</div>}
      {education.length > 0 && <div className="bio-history"><h3>교육 및 활동</h3>{education.map(x => <p key={x.title + x.period}>{x.title} · {x.organization} · {x.period}</p>)}</div>}
      {profile.resumeUrl && <a className="text-link" href={profile.resumeUrl}>이력서 보기 ↗</a>}
    </section>
  </main>;
}

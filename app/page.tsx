import Link from "next/link";
import Image from "next/image";
import { ArcadeMenu } from "../components/site-shell";
import { PixelAvatar } from "../components/pixel-avatar";
import { PixelIcon } from "../components/pixel-icon";
import { PixelTitle } from "../components/pixel-title";
import { education, experiences, profile, projects } from "../lib/content";

export default function Home() {
  return <main id="main" className="wrap home">
    <section className="profile-console" aria-labelledby="profile-title">
      <div className="console-bar"><span><span className="window-dots" aria-hidden="true"><i/><i/><i/></span> NAMI PROFILE</span><span>PLAYER 01</span></div>
      <div className="console-body">
        <div className="profile-copy">
          <p className="pixel-kicker"><span aria-hidden="true">▸</span> HELLO, I’M</p>
          <h1 id="profile-title"><span className="sr-only">Hello, I’m NAMI!</span><PixelTitle /></h1>
          <p className="profile-role">{profile.title}</p>
          <p className="profile-intro">{profile.intro}</p>
          <div className="profile-actions">
            <a className="play-button" href="#portfolio"><PixelIcon name="portfolio" /> 포트폴리오 보기 <span aria-hidden="true">→</span></a>
            {profile.links.slice(0, 2).map(link => <a className="profile-link" key={link.url} href={link.url} target="_blank" rel="noreferrer"><PixelIcon name="links" /> {link.label} ↗</a>)}
            <a className="profile-link" href="#contact"><PixelIcon name="contact" /> CONTACT</a>
          </div>
        </div>
        <div className="avatar-stage">
          <span className="stage-star star-one" aria-hidden="true"><PixelIcon name="star" /></span>
          <span className="stage-star star-two" aria-hidden="true"><PixelIcon name="star" /></span>
          <span className="stage-heart" aria-hidden="true"><PixelIcon name="heart" /></span>
          <div className="avatar-halo" aria-hidden="true" />
          <PixelAvatar />
          <div className="avatar-ground" aria-hidden="true" />
          <div className="stage-caption"><span>AVATAR</span><span>01</span></div>
        </div>
      </div>
      <div className="status-bar"><span className="status-indicator"><i/> PROFILE ONLINE</span><span className="status-hearts" aria-hidden="true">{[0,1,2,3].map(i => <PixelIcon key={i} name="heart" />)}</span></div>
    </section>
    <div className="menu-heading"><span className="eyebrow">GAME MENU</span><span className="menu-hint">메뉴를 선택해 주세요</span></div>
    <ArcadeMenu />
    <section id="portfolio" className="content-section">
      <div className="section-title"><span className="section-number">01</span><div><p className="eyebrow">WORK ARCHIVE</p><h2>Portfolio<span>.</span></h2></div></div>
      {projects.length ? <div className="project-grid">{projects.map(project => <Link className="project-card" key={project.slug} href={`/projects/${project.slug}`}>
        {project.image && <Image src={project.image} alt={project.imageAlt} width={640} height={400} />}
        <div><p className="eyebrow">{project.category}</p><h3>{project.title} ↗</h3><p>{project.summary}</p><p className="muted">{project.tools}</p></div>
      </Link>)}</div> : <div className="empty-panel"><div className="empty-icon"><PixelIcon name="portfolio" /></div><div><p className="eyebrow">ARCHIVE EMPTY</p><h3>작업물을 준비하고 있어요</h3><p>등록된 프로젝트가 생기면 이곳에서 살펴볼 수 있어요.</p></div></div>}
    </section>
    <section id="about" className="content-section">
      <div className="section-title"><span className="section-number">02</span><div><p className="eyebrow">PLAYER PROFILE</p><h2>About me<span>.</span></h2></div></div>
      <div className="info-panel"><p className="profile-role">{profile.title}</p><p>{profile.intro}</p>
        {experiences.length > 0 && <div><h3>경력</h3>{experiences.map(x => <p key={x.title + x.period}>{x.title} · {x.organization} · {x.period} — {x.description}</p>)}</div>}
        {education.length > 0 && <div><h3>교육 및 활동</h3>{education.map(x => <p key={x.title}>{x.title} · {x.organization} · {x.period}</p>)}</div>}
        {profile.resumeUrl && <a className="text-link" href={profile.resumeUrl}>이력서 보기 ↗</a>}
      </div>
    </section>
    <section id="links" className="content-section">
      <div className="section-title"><span className="section-number">03</span><div><p className="eyebrow">CHANNEL SELECT</p><h2>My links<span>.</span></h2></div></div>
      <div className="link-list">{profile.links.map(link => <a className="link-row" key={link.url} href={link.url} target="_blank" rel="noreferrer"><PixelIcon name="links" /><span><strong>{link.label}</strong><small>{link.description}</small></span><span aria-hidden="true">↗</span></a>)}</div>
    </section>
    <section id="contact" className="content-section">
      <div className="section-title"><span className="section-number">04</span><div><p className="eyebrow">GET IN TOUCH</p><h2>Contact<span>.</span></h2></div></div>
      <div className="info-panel contact-panel"><PixelIcon name="contact" /><div><h3>연락하기</h3>{profile.email ? <a className="text-link" href={`mailto:${profile.email}`}>{profile.email} ↗</a> : <p>이메일 연락처는 아직 등록되지 않았어요.</p>}</div></div>
    </section>
  </main>;
}


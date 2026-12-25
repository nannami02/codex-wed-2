import { profile, projects } from "../lib/content";
import { PixelIcon, type PixelIconName } from "./pixel-icon";

function Arrow({ external = false }: { external?: boolean }) {
  return <span className="link-arrow" aria-hidden="true">{external ? "↗" : "›"}</span>;
}

export function BioLinks() {
  const github = profile.links.find(link => link.label.toLowerCase() === "github");
  const others = profile.links.filter(link => link !== github);
  const icon = (name: PixelIconName) => <span className="link-icon"><PixelIcon name={name} /></span>;
  return <nav className="bio-links" aria-label="주요 링크">
    {projects.length > 0 && <a className="bio-link link-portfolio" href="#portfolio">{icon("portfolio")}<span>PORTFOLIO</span><Arrow /></a>}
    <a className="bio-link link-about" href="#about">{icon("about")}<span>ABOUT ME</span><Arrow /></a>
    {github && <a className="bio-link link-github" href={github.url} target="_blank" rel="noreferrer">{icon("links")}<span>GITHUB</span><Arrow external /></a>}
    {profile.email && <a className="bio-link link-contact" href={`mailto:${profile.email}`}>{icon("contact")}<span>CONTACT</span><Arrow external /></a>}
    {others.map(link => <a className="bio-link link-extra" key={link.url} href={link.url} target="_blank" rel="noreferrer">{icon("links")}<span>{link.label}</span><Arrow external /></a>)}
  </nav>;
}

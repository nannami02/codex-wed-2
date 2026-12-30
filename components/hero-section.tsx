import Image from "next/image";
import { profile } from "../lib/content";

export function HeroSection() {
  return <section className="hero-section" aria-labelledby="hero-title">
    <div className="hero-art" aria-hidden="true">
      <Image src="/nami-identity-form.webp" alt="" fill priority sizes="(max-width: 800px) 100vw, 65vw" />
    </div>
    <div className="hero-copy">
      <p className="hero-kicker"><span className="accent-line" /> PERSONAL PORTFOLIO</p>
      <h1 id="hero-title">{profile.name}<span>.</span></h1>
      <p className="hero-role">{profile.title}</p>
      <a href="#done" className="hero-action">Selected work <span aria-hidden="true">↓</span></a>
    </div>
    <div className="hero-art-caption" aria-hidden="true"><span>NAMI / IDENTITY FORM</span><span>01 — 01</span></div>
  </section>;
}

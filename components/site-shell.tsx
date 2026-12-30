"use client";

import Link from "next/link";
import { useState } from "react";

const sections = [
  ["WHO", "who"], ["DONE", "done"], ["GOOD", "good"], ["HAVE BEEN", "have-been"], ["CONTACT", "contact"],
] as const;

export function SiteShell({ children }: { children: React.ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false);
  return <>
    <a className="skip-link" href="#main">본문으로 건너뛰기</a>
    <header className="site-header">
      <div className="header-inner">
        <Link href="/" className="header-brand" aria-label="NAMI 홈" onClick={() => setMenuOpen(false)}>NAMI<span>.</span></Link>
        <button className="menu-toggle" type="button" aria-expanded={menuOpen} aria-controls="site-navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? "CLOSE" : "MENU"} <span aria-hidden="true">{menuOpen ? "×" : "+"}</span></button>
        <nav id="site-navigation" className={menuOpen ? "site-nav is-open" : "site-nav"} aria-label="주요 메뉴" onKeyDown={e => { if (e.key === "Escape") setMenuOpen(false); }}>
          {sections.map(([label, id]) => <Link key={id} href={`/#${id}`} onClick={() => setMenuOpen(false)}>{label}</Link>)}
        </nav>
      </div>
    </header>
    {children}
    <footer className="site-footer">
      <div className="footer-inner"><Link href="/" className="footer-brand">NAMI<span>.</span></Link><span>PERSONAL PORTFOLIO</span><a href="#main">맨 위로 ↑</a></div>
    </footer>
  </>;
}

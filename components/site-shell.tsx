"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { navigation } from "../lib/content";
import { PixelIcon } from "./pixel-icon";

export function SiteShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  return <>
    <a className="skip-link" href="#main">본문으로 건너뛰기</a>
    <header className="site-header">
      <div className="header-inner wrap">
        <Link href="/" className="wordmark" aria-label="NAMI 홈"><span className="brand-icon"><PixelIcon name="star" /></span> NAMI<span className="brand-dot">.</span></Link>
        <span className="header-caption">PERSONAL WEBSITE</span>
        <Link href="/#contact" className="header-contact"><PixelIcon name="contact" /> CONTACT</Link>
      </div>
    </header>
    {children}
    <footer className="site-footer wrap">
      <Link href="/" className="footer-brand">NAMI<span>.</span></Link>
      <span>PERSONAL WEBSITE</span>
      <Link href={pathname === "/" ? "#main" : "/"}>{pathname === "/" ? "맨 위로 ↑" : "홈으로 ↑"}</Link>
    </footer>
  </>;
}

export function ArcadeMenu() {
  return <nav className="arcade-menu" aria-label="페이지 메뉴">
    {navigation.map((item, index) => <Link key={item.id} href={`#${item.id}`} className={`menu-tile tile-${item.icon}`}>
      <span className="tile-top"><span>0{index + 1}</span><span aria-hidden="true">↗</span></span>
      <PixelIcon name={item.icon} className="tile-icon" />
      <span className="tile-label">{item.label}</span>
    </Link>)}
  </nav>;
}


import Link from "next/link";

export function SiteShell({ children }: { children: React.ReactNode }) {
  return <>
    <a className="skip-link" href="#main">본문으로 건너뛰기</a>
    {children}
    <footer className="site-footer">
      <Link href="/" aria-label="NAMI 홈">NAMI<span aria-hidden="true"> ✦</span></Link>
      <span>Personal website</span>
    </footer>
  </>;
}

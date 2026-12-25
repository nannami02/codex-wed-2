"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { createContext, useContext, useEffect, useRef, useState } from "react";
import { navigation, profile } from "../lib/content";

const InquiryContext = createContext<() => void>(() => {});
export function InquiryButton({ children, className = "button button-dark" }: { children: React.ReactNode; className?: string }) {
  const open = useContext(InquiryContext);
  return <button className={className} onClick={open}>{children}</button>;
}

export function SiteShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [active, setActive] = useState("");
  const [menu, setMenu] = useState(false);
  const [open, setOpen] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const [status, setStatus] = useState("");
  useEffect(() => {
    if (pathname !== "/") { setActive(""); return; }
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id);
    }, { rootMargin: "-20% 0px -55% 0px" });
    navigation.forEach(({ id }) => { const el = document.getElementById(id); if (el) observer.observe(el); });
    return () => observer.disconnect();
  }, [pathname]);
  useEffect(() => {
    const el = dialog.current;
    if (open && !el?.open) el?.showModal();
    if (!open && el?.open) el.close();
  }, [open]);
  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const body = `이름: ${data.get("name")}\n이메일: ${data.get("email")}\n유형: ${data.get("type")}\n\n${data.get("message")}`;
    if (profile.email) {
      window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent("NAMI 문의 — " + data.get("type"))}&body=${encodeURIComponent(body)}`;
      setStatus("이메일 앱에서 전송을 완료해 주세요.");
    } else {
      navigator.clipboard.writeText(body).then(() => setStatus("문의 내용이 복사되었습니다. 연락처 등록 후 이용할 수 있습니다."))
        .catch(() => setStatus("복사하지 못했습니다. 입력 내용을 직접 복사해 주세요."));
    }
  }
  return <InquiryContext.Provider value={() => { setStatus(""); setOpen(true); }}>
    <header className="site-header">
      <div className="header-inner wrap">
        <Link href="/" className="wordmark" aria-label="NAMI 홈" onClick={() => { setMenu(false); setActive(""); }}>NAMI<span>.</span></Link>
        <button className="menu-toggle" aria-expanded={menu} aria-controls="main-nav" onClick={() => setMenu(!menu)}>{menu ? "닫기" : "메뉴"}</button>
        <nav id="main-nav" className={menu ? "nav nav-open" : "nav"} aria-label="주요 메뉴">
          {navigation.map(item => <Link key={item.id} href={`/#${item.id}`} className={active === item.id ? "nav-active" : ""} onClick={() => { setMenu(false); setActive(item.id); }}>{item.label}</Link>)}
        </nav>
        <InquiryButton className="header-cta">문의하기 <span aria-hidden="true">↗</span></InquiryButton>
      </div>
    </header>
    {children}
    <footer className="site-footer wrap"><Link href="/" className="wordmark">NAMI<span>.</span></Link><span>Personal Design Portfolio</span><a href="#top">맨 위로 ↑</a></footer>
    <dialog ref={dialog} className="inquiry-dialog" onClose={() => setOpen(false)} onClick={e => { if (e.target === e.currentTarget) setOpen(false); }}>
      <div className="dialog-inner">
        <div className="dialog-heading"><div><span className="eyebrow">CONTACT</span><h2>문의하기</h2></div><button type="button" className="close-button" aria-label="문의 창 닫기" onClick={() => setOpen(false)}>×</button></div>
        <p className="muted">{profile.email ? "문의 내용을 작성하면 이메일 앱으로 연결됩니다." : "연락처가 아직 등록되지 않았습니다. 작성한 내용을 복사할 수 있습니다."}</p>
        <form onSubmit={submit} className="inquiry-form">
          <label>이름<input name="name" required maxLength={100} autoComplete="name" /></label>
          <label>이메일<input name="email" required type="email" autoComplete="email" /></label>
          <label>문의 유형<select name="type" required defaultValue=""><option value="" disabled>선택해 주세요</option>{["채용", "협업", "프로젝트", "기타"].map(x => <option key={x}>{x}</option>)}</select></label>
          <label>문의 내용<textarea name="message" required rows={4} maxLength={5000} /></label>
          <button className="button button-dark" type="submit">{profile.email ? "이메일로 보내기 ↗" : "문의 내용 복사"}</button>
          <p role="status" className="form-status">{status}</p>
        </form>
      </div>
    </dialog>
  </InquiryContext.Provider>;
}

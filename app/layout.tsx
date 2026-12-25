import type { Metadata } from "next";
import "./styles.css";
import { SiteShell } from "../components/site-shell";

export const metadata: Metadata = {
  title: { default: "NAMI — Design Portfolio", template: "%s | NAMI" },
  description: "NAMI의 디자인 역량, 프로젝트와 경험을 소개하는 개인 포트폴리오입니다.",
  openGraph: {
    title: "NAMI — Design Portfolio",
    description: "디자인 역량과 프로젝트를 연결하는 NAMI의 포트폴리오",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="ko"><body><SiteShell>{children}</SiteShell></body></html>;
}

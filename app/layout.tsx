import type { Metadata } from "next";
import "./styles.css";
import { SiteShell } from "../components/site-shell";

export const metadata: Metadata = {
  title: { default: "NAMI — Personal Website", template: "%s | NAMI" },
  description: "NAMI의 소개, 디자인 포트폴리오와 연락 채널을 모은 개인 웹사이트입니다.",
  openGraph: {
    title: "NAMI — Personal Website",
    description: "NAMI의 개인 프로필과 포트폴리오",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="ko"><body><SiteShell>{children}</SiteShell></body></html>;
}

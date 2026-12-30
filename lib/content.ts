export const profile = {
  name: "NAMI",
  title: "VISUAL DESIGNER / CREATIVE MAKER",
  intro: "안녕하세요, 나미입니다. 디자인과 크리에이티브 작업을 이곳에 모아 소개합니다.",
  email: "",
  resumeUrl: "",
  links: [
    { label: "GitHub", url: "https://github.com/nannami02/codex-wed-2", description: "NAMI 사이트 저장소" },
  ],
};

export type Project = {
  slug: string;
  title: string;
  category: string;
  summary: string;
  tools: string;
  image: string;
  imageAlt: string;
  background: string;
  role: string;
  process: string;
  outcome: string;
  gallery?: { src: string; alt: string; width: number; height: number; caption?: string }[];
  externalUrl?: string;
};

// 실제로 확인된 프로젝트만 추가하세요.
export const projects: Project[] = [];

export const strengths: { title: string; description: string; tools?: string }[] = [];

export const experiences: { title: string; organization: string; period: string; description: string }[] = [];
export const education: { title: string; organization: string; period: string }[] = [];

export const navigation = [
  { id: "portfolio", label: "PORTFOLIO", icon: "portfolio" },
  { id: "about", label: "ABOUT ME", icon: "about" },
  { id: "links", label: "MY LINKS", icon: "links" },
  { id: "contact", label: "CONTACT", icon: "contact" },
] as const;


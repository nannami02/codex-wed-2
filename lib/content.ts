export const profile = {
  name: "NAMI",
  title: "디지털 프로덕트 디자이너",
  intro: "사람의 경험을 이해하고, 복잡한 문제를 명료한 디자인으로 풀어갑니다.",
  email: "",
  github: "",
  resumeUrl: "",
  links: [] as { label: string; url: string }[],
};

export const strengths = [
  { title: "Product Design", description: "사용자 여정을 중심으로 문제를 정의하고 일관된 제품 경험을 설계합니다.", tools: "UX/UI · Wireframe · Prototype" },
  { title: "Design Systems", description: "재사용 가능한 컴포넌트와 원칙으로 제품의 일관성을 높입니다.", tools: "Components · Tokens · Guidelines" },
  { title: "Research & Strategy", description: "사용자와 비즈니스의 맥락을 살펴 실행 가능한 디자인 방향을 찾습니다.", tools: "Research · Journey Mapping · Workshop" },
];

export type Project = {
  slug: string;
  title: string;
  category: string;
  summary: string;
  year: string;
  role: string;
  background: string;
  process: string;
  tools: string;
  outcome: string;
  artwork: "orbit" | "grid" | "wave";
  imageAlt: string;
};

// 예시 콘텐츠입니다. 실제 프로젝트 자료로 교체하세요.
export const projects: Project[] = [
  {
    slug: "orbit-workspace",
    title: "Orbit Workspace",
    category: "Product Design",
    summary: "팀의 업무 흐름을 한곳에 연결하는 협업 워크스페이스 콘셉트.",
    year: "2025",
    role: "UX/UI Design",
    background: "분산된 업무 정보를 한눈에 파악할 수 있는 공간을 탐색하는 예시 프로젝트입니다.",
    process: "핵심 사용자 흐름을 정리하고 정보 구조와 주요 화면의 프로토타입을 설계합니다.",
    tools: "Figma · FigJam",
    outcome: "워크스페이스 대시보드 및 인터랙션 프로토타입",
    artwork: "orbit",
    imageAlt: "보라색 궤도가 겹쳐진 Orbit Workspace 추상 그래픽",
  },
  {
    slug: "form-system",
    title: "Form System",
    category: "Design System",
    summary: "일관된 디지털 경험을 위한 모듈형 디자인 시스템 콘셉트.",
    year: "2024",
    role: "System Design",
    background: "여러 화면에서 반복되는 UI 패턴을 정리하기 위한 예시 프로젝트입니다.",
    process: "기본 요소를 분류하고 토큰과 컴포넌트의 사용 원칙을 정리합니다.",
    tools: "Figma · Tokens",
    outcome: "컴포넌트 라이브러리 및 사용 가이드",
    artwork: "grid",
    imageAlt: "주황색 모듈이 격자로 배열된 Form System 그래픽",
  },
  {
    slug: "flow-journal",
    title: "Flow Journal",
    category: "UX Research",
    summary: "일상의 기록 습관을 돕는 저널 서비스 탐색 콘셉트.",
    year: "2024",
    role: "Research & UX",
    background: "기록을 시작하고 지속하는 과정의 장벽을 탐색하는 예시 프로젝트입니다.",
    process: "가상의 사용자 여정을 정리하고 기록 경험의 가설을 시각화합니다.",
    tools: "FigJam · Figma",
    outcome: "사용자 여정 지도 및 서비스 콘셉트",
    artwork: "wave",
    imageAlt: "청록색 물결이 이어지는 Flow Journal 추상 그래픽",
  },
];

export const experiences: { title: string; organization: string; period: string; description: string }[] = [];
export const education: { title: string; organization: string; period: string }[] = [];

export const navigation = [
  { id: "who", label: "WHO" },
  { id: "good", label: "GOOD" },
  { id: "done", label: "DONE" },
  { id: "have-been", label: "HAVE BEEN" },
  { id: "contact", label: "CONTACT" },
];

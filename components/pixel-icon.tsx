export type PixelIconName = "portfolio" | "about" | "links" | "contact" | "star" | "heart";

const shapes: Record<PixelIconName, string> = {
  portfolio: "M2 5h7v2h3v2h9v3h-2v8H3V10H2z M5 9v2h13V9z",
  about: "M8 3h8v2h2v7h-2v2H8v-2H6V5h2z M6 16h12v2h3v5H3v-5h3z",
  links: "M12 3h7v2h3v7h-3v2h-4v-3h3V9h1V7h-7v3H9V6h3z M5 10h4v3H6v2H5v2h7v-3h3v4h-3v3H5v-2H2v-7h3z",
  contact: "M2 5h20v15H2z M4 7v3h2v2h3v2h6v-2h3v-2h2V7h-2v2h-3v2H9V9H6V7z",
  star: "M10 2h4v5h3v2h6v4h-4v3h-3v3h2v4h-4v-3h-4v3H6v-4h2v-3H5v-3H1V9h6V7h3z",
  heart: "M3 5h6v2h2v2h2V7h2V5h6v2h2v8h-3v3h-3v3h-3v2h-4v-2H7v-3H4v-3H1V7h2z",
};

export function PixelIcon({ name, className = "" }: { name: PixelIconName; className?: string }) {
  return <svg className={className} viewBox="0 0 24 24" aria-hidden="true" shapeRendering="crispEdges"><path d={shapes[name]} fill="currentColor" fillRule="evenodd" /></svg>;
}


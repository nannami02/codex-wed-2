"use client";

import { useEffect, useRef } from "react";

export function Reveal({ children }: { children: React.ReactNode }) {
  const element = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const node = element.current;
    if (!node || !("IntersectionObserver" in window) ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      node.getBoundingClientRect().top < window.innerHeight) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        node.classList.remove("reveal-pending");
        observer.disconnect();
      }
    }, { threshold: 0.08 });
    node.classList.add("reveal-pending");
    observer.observe(node);
    return () => { observer.disconnect(); node.classList.remove("reveal-pending"); };
  }, []);
  return <div className="reveal" ref={element}>{children}</div>;
}

"use client";

import { useEffect, useRef } from "react";

const STICKY_GAP = 20;

export function StickyArticleSidebar({ children }) {
  const asideRef = useRef(null);
  useEffect(() => {
    const el = asideRef.current;
    if (!el) return undefined;
    const update = () => {
      const top = Math.min(STICKY_GAP, window.innerHeight - el.offsetHeight - STICKY_GAP);
      el.style.top = `${top}px`;
    };
    update();
    const observer = typeof ResizeObserver !== "undefined" ? new ResizeObserver(update) : null;
    observer?.observe(el);
    window.addEventListener("resize", update);
    return () => {
      observer?.disconnect();
      window.removeEventListener("resize", update);
    };
  }, []);
  return (
    <aside ref={asideRef} className="sticky flex flex-col gap-[18px] max-[900px]:static" style={{ top: STICKY_GAP }}>
      {children}
    </aside>
  );
}

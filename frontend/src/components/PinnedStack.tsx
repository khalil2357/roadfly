"use client";
import { useEffect, useRef } from "react";

/** Sticky block that stays fixed on desktop (lg and up); normal flow below that. If it is taller than the
 *  viewport, it scrolls until its bottom edge is visible, then pins there. */
export default function PinnedStack({ children, offset = 60 }: { children: React.ReactNode; offset?: number }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const update = () => {
      el.style.setProperty("--pin-top", `${Math.min(offset, window.innerHeight - el.offsetHeight)}px`);
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    window.addEventListener("resize", update);
    return () => { ro.disconnect(); window.removeEventListener("resize", update); };
  }, [offset]);

  return <div ref={ref} className="relative z-0 lg:sticky lg:top-[var(--pin-top)]" style={{ "--pin-top": `${offset}px` } as React.CSSProperties}>{children}</div>;
}

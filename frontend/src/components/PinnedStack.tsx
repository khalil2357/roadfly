"use client";
import { useEffect, useRef } from "react";

/** Sticky block that stays fixed on every screen. If it is taller than the
 *  viewport, it scrolls until its bottom edge is visible, then pins there. */
export default function PinnedStack({ children, offset = 60 }: { children: React.ReactNode; offset?: number }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const update = () => {
      el.style.top = `${Math.min(offset, window.innerHeight - el.offsetHeight)}px`;
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    window.addEventListener("resize", update);
    return () => { ro.disconnect(); window.removeEventListener("resize", update); };
  }, [offset]);

  return <div ref={ref} className="sticky z-0" style={{ top: offset }}>{children}</div>;
}

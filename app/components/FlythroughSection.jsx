"use client";
import { useEffect, useRef } from "react";
export default function FlythroughSection({ children, hero = false }) {
  const outer = useRef(null),
    inner = useRef(null);
  useEffect(() => {
    const o = outer.current,
      n = inner.current;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let id = 0,
      on = false;
    const paint = () => {
      id = 0;
      const r = o.getBoundingClientRect(),
        h = innerHeight;
      if (hero) {
        const p = Math.min(1, Math.max(0, (80 - r.top) / r.height));
        n.style.transform = `translate3d(0,${p * 60}px,0) scale(${1 + p * 0.08})`;
        n.style.opacity = 1 - p * 0.7;
      } else {
        const q = 1 - Math.min(1, Math.max(0, (h - r.top) / (h * 0.6)));
        n.style.transform = q
          ? `perspective(1200px) translate3d(0,${q * 50}px,0) rotateX(${q * 4}deg) scale(${1 - q * 0.06})`
          : "none";
        n.style.opacity = 1 - q * 0.4;
      }
    };
    const ask = () => {
      if (on && !id) id = requestAnimationFrame(paint);
    };
    const io = new IntersectionObserver(([e]) => {
      on = e.isIntersecting;
      ask();
    });
    io.observe(o);
    addEventListener("scroll", ask, { passive: true });
    addEventListener("resize", ask);
    return () => {
      io.disconnect();
      cancelAnimationFrame(id);
      removeEventListener("scroll", ask);
      removeEventListener("resize", ask);
    };
  }, [hero]);
  return (
    <div ref={outer} className="overflow-x-clip">
      <div ref={inner}>{children}</div>
    </div>
  );
}

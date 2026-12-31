"use client";
import { useEffect, useRef } from "react";
import { work, img } from "../lib/data";
export default function CurvedWorkMarquee() {
  const box = useRef(null),
    track = useRef(null);
  useEffect(() => {
    const el = box.current,
      t = track.current;
    let x = 0,
      vel = 0,
      last = 0,
      down = false,
      raf = 0,
      visible = false;
    const auto = matchMedia("(prefers-reduced-motion: reduce)").matches
      ? 0
      : -0.5;
    const loop = () => {
      if (!down) {
        x += auto + vel;
        vel *= 0.95;
      }
      const half = t.scrollWidth / 2;
      if (half) x = ((x % half) - half) % half;
      t.style.transform = `translate3d(${x}px,0,0)`;
      raf = visible ? requestAnimationFrame(loop) : 0;
    };
    const pd = (e) => {
      down = true;
      last = e.clientX;
      vel = 0;
      el.setPointerCapture(e.pointerId);
    };
    const pm = (e) => {
      if (!down) return;
      vel = e.clientX - last;
      x += vel;
      last = e.clientX;
    };
    const pu = () => {
      down = false;
    };
    const ev = [
      ["pointerdown", pd],
      ["pointermove", pm],
      ["pointerup", pu],
      ["pointercancel", pu],
    ];
    ev.forEach(([n, f]) => el.addEventListener(n, f));
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible && !raf) raf = requestAnimationFrame(loop);
    });
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      ev.forEach(([n, f]) => el.removeEventListener(n, f));
    };
  }, []);
  return (
    <div
      ref={box}
      className="relative cursor-grab touch-pan-y select-none overflow-hidden active:cursor-grabbing"
    >
      <div ref={track} className="flex w-max">
        {[...work, ...work].map(([name, id], i) => (
          <figure
            key={i}
            className="group relative mr-3 h-72 w-60 md:h-[440px] md:w-96"
          >
            <img
              src={img(id, 800)}
              alt={name}
              draggable={false}
              loading="lazy"
              decoding="async"
              className="h-full w-full bg-neutral-200 object-cover"
            />
            <figcaption className="absolute bottom-14 left-4 rounded-full bg-white px-3 py-1 text-xs md:opacity-0 md:group-hover:opacity-100">
              {name}
            </figcaption>
          </figure>
        ))}
      </div>
      {["top-0", "bottom-0 rotate-180"].map((p) => (
        <svg
          key={p}
          viewBox="0 0 1440 100"
          preserveAspectRatio="none"
          className={`pointer-events-none absolute -my-px h-10 w-full fill-white md:h-20 ${p}`}
        >
          <path d="M0 0H1440V100Q720-60 0 100Z" />
        </svg>
      ))}
    </div>
  );
}

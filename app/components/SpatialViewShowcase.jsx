"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Sun, Moon, RotateCcw } from "lucide-react";
import { img } from "../lib/data";
import FogCanvas from "./FogCanvas";

const SPOTS = [
  { label: "Decorative Ceilings", left: 50, top: 18, yaw: 0.14 },
  { label: "Architectural Woodwork", left: 20, top: 48, yaw: 0.36 },
  { label: "Customised Furniture", left: 62, top: 72, yaw: 0.64 },
  { label: "Engineered Stone", left: 82, top: 58, yaw: 0.88 },
];

const PRESETS = [
  ["Entry", 0.12],
  ["CNC Bay", 0.38],
  ["Atrium", 0.64],
  ["Lounge", 0.9],
];

const PANO_SRC = img("1600607687939-ce8a6c25118c", 1600);

function wrapOffset(val, period) {
  if (!period) return 0;
  return ((((val % period) + period) % period) - period) % period;
}

export default function SpatialViewShowcase() {
  const [night, setNight] = useState(false);
  const [spot, setSpot] = useState(null);
  const [glide, setGlide] = useState(false);
  const [offset, setOffset] = useState(0);

  const viewRef = useRef(null);
  const trackRef = useRef(null);
  const dragRef = useRef({ active: false, lastX: 0, pointerId: null });
  const offsetRef = useRef(0);
  const periodRef = useRef(0);

  const measurePeriod = useCallback(() => {
    const track = trackRef.current;
    if (!track) return 0;
    // Two identical 2-tile seamless loops sit inside the track.
    const half = track.scrollWidth / 2;
    periodRef.current = half;
    return half;
  }, []);

  useEffect(() => {
    const period = measurePeriod();
    if (period && offsetRef.current === 0) {
      const start = -period * 0.25;
      offsetRef.current = start;
      setOffset(start);
    }
    const ro = new ResizeObserver(() => {
      const nextPeriod = measurePeriod();
      if (nextPeriod) {
        const wrapped = wrapOffset(offsetRef.current, nextPeriod);
        offsetRef.current = wrapped;
        setOffset(wrapped);
      }
    });
    if (viewRef.current) ro.observe(viewRef.current);
    return () => ro.disconnect();
  }, [measurePeriod]);

  const applyDelta = useCallback(
    (delta, smoothGlide = false) => {
      const period = periodRef.current || measurePeriod();
      if (!period) return;
      setGlide(smoothGlide);
      const next = wrapOffset(offsetRef.current + delta, period);
      offsetRef.current = next;
      setOffset(next);
    },
    [measurePeriod]
  );

  const goToPreset = (fraction) => {
    const view = viewRef.current;
    const period = periodRef.current || measurePeriod();
    if (!view || !period) return;
    const cycleWidth = period / 2; // One full 360° (2-tile mirrored) loop
    const target = -(fraction * cycleWidth) + view.clientWidth * 0.15;
    setSpot(null);
    setGlide(true);
    const wrapped = wrapOffset(target, period);
    offsetRef.current = wrapped;
    setOffset(wrapped);
  };

  const onPointerDown = (e) => {
    if (e.target.closest("button")) return;
    measurePeriod();
    dragRef.current = { active: true, lastX: e.clientX, pointerId: e.pointerId };
    setGlide(false);
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e) => {
    if (!dragRef.current.active) return;
    const dx = e.clientX - dragRef.current.lastX;
    dragRef.current.lastX = e.clientX;
    applyDelta(dx * 1.15, false);
  };

  const endDrag = (e) => {
    if (!dragRef.current.active) return;
    try {
      if (dragRef.current.pointerId !== null) {
        e.currentTarget.releasePointerCapture(dragRef.current.pointerId);
      }
    } catch {
      // Ignore if already released
    }
    dragRef.current = { active: false, lastX: 0, pointerId: null };
  };

  return (
    <section
      aria-labelledby="spatial-heading"
      className="relative left-1/2 w-screen -translate-x-1/2 overflow-x-clip py-16 md:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-4 md:px-12 lg:px-24 xl:px-40">
        <div className="flex flex-col items-center text-center">
          <h2
            id="spatial-heading"
            className="text-3xl font-semibold tracking-tight text-neutral-900 md:text-5xl"
          >
            Interactive 360° spatial and lighting view
          </h2>
          <p className="mt-3 max-w-2xl text-sm text-neutral-600 md:text-base">
            Drag horizontally or use arrow keys to pan 360°, then compare
            natural daylight against evening architectural illumination.
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
            {PRESETS.map(([label, fraction]) => (
              <button
                key={label}
                type="button"
                onClick={() => goToPreset(fraction)}
                className="rounded-full border border-neutral-300 bg-white px-4 py-2 text-xs font-medium text-neutral-800 transition hover:border-neutral-900 hover:bg-neutral-100 sm:text-sm"
              >
                {label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => goToPreset(0)}
              aria-label="Reset 360 view"
              className="inline-flex items-center gap-1.5 rounded-full border border-neutral-200 px-3 py-2 text-xs text-neutral-600 transition hover:bg-neutral-100"
            >
              <RotateCcw size={14} />
              Reset
            </button>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-8 max-w-[1920px] px-0 sm:px-4 md:px-12 lg:px-24 xl:px-40">
        <div
          ref={viewRef}
          tabIndex={0}
          role="region"
          aria-label="360 degree architectural panorama, use left and right arrow keys to pan"
          onKeyDown={(e) => {
            if (e.key === "ArrowLeft") {
              e.preventDefault();
              applyDelta(96, true);
            }
            if (e.key === "ArrowRight") {
              e.preventDefault();
              applyDelta(-96, true);
            }
          }}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          className="relative h-[min(78svh,760px)] min-h-[440px] w-full cursor-grab touch-pan-y select-none overflow-hidden rounded-none bg-neutral-900 active:cursor-grabbing sm:rounded-3xl"
        >
          {/* Seamless 360° mirrored loop (2 identical cycles) */}
          <div
            ref={trackRef}
            className="flex h-full w-max will-change-transform"
            style={{
              transform: `translate3d(${offset}px,0,0)`,
              transition: glide
                ? "transform 1.25s cubic-bezier(0.16, 1, 0.3, 1)"
                : "none",
            }}
          >
            {[0, 1].map((loopIdx) => (
              <div key={loopIdx} className="flex h-full shrink-0">
                {[0, 1].map((mirrorIdx) => (
                  <div
                    key={mirrorIdx}
                    className="relative h-full w-[140vw] shrink-0 sm:w-[115vw] lg:w-[92vw]"
                  >
                    <img
                      src={PANO_SRC}
                      alt="Dhiman Enterprises architectural interior panorama"
                      draggable={false}
                      loading="eager"
                      decoding="async"
                      className="h-full w-full object-cover transition-[filter] duration-1000 ease-out"
                      style={{
                        transform: mirrorIdx ? "scaleX(-1)" : "none",
                        filter: night
                          ? "brightness(0.72) contrast(1.08) saturate(0.92)"
                          : "brightness(1.04) contrast(0.98) saturate(1.06)",
                      }}
                    />

                    {mirrorIdx === 0 &&
                      SPOTS.map((item) => (
                        <button
                          key={`${loopIdx}-${item.label}`}
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setSpot(item.label);
                          }}
                          aria-label={item.label}
                          style={{ left: `${item.left}%`, top: `${item.top}%` }}
                          className="group absolute z-20 -translate-x-1/2 -translate-y-1/2"
                        >
                          <span className="flex h-7 w-7 items-center justify-center rounded-full border-2 border-white bg-neutral-950/80 shadow-lg transition group-hover:scale-110">
                            <span className="h-2 w-2 rounded-full bg-amber-300" />
                          </span>
                          <span className="pointer-events-none mt-1.5 hidden whitespace-nowrap rounded-full bg-neutral-950/80 px-2.5 py-0.5 text-[11px] font-medium text-white backdrop-blur-sm md:block">
                            {item.label}
                          </span>
                        </button>
                      ))}
                  </div>
                ))}
              </div>
            ))}
          </div>

          {/* Natural Daylight Grading (cool zenith skylight + soft warm bounce) */}
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute inset-0 z-10 transition-opacity duration-1000 ${
              night ? "opacity-0" : "opacity-100"
            }`}
          >
            <div className="absolute inset-0 bg-gradient-to-b from-sky-100/35 via-transparent to-stone-900/20" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_72%_18%,rgba(255,248,231,0.45),transparent_52%)]" />
          </div>

          {/* Natural Evening / Dusk Grading (slate blue ambient + warm cove lamps) */}
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute inset-0 z-10 transition-opacity duration-1000 ${
              night ? "opacity-100" : "opacity-0"
            }`}
          >
            <div className="absolute inset-0 bg-gradient-to-b from-slate-950/55 via-slate-900/25 to-neutral-950/65" />
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_32%,rgba(251,191,114,0.28),transparent_58%)]" />
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_22%_68%,rgba(245,158,11,0.22),transparent_42%)]" />
          </div>

          <FogCanvas night={night} />

          {spot && (
            <div
              role="status"
              className="absolute left-4 top-4 z-20 flex items-center gap-3 rounded-full bg-white/95 px-4 py-2 text-xs font-medium text-neutral-900 shadow-sm backdrop-blur sm:text-sm"
            >
              <span>{spot}</span>
              <button
                type="button"
                onClick={() => setSpot(null)}
                className="text-neutral-500 hover:text-neutral-900"
              >
                ×
              </button>
            </div>
          )}

          {/* Day / Night Dock */}
          <div className="absolute bottom-4 left-1/2 z-20 flex -translate-x-1/2 gap-1 whitespace-nowrap rounded-full border border-white/35 bg-neutral-950/35 p-1 backdrop-blur-[14px]">
            {[
              [false, "Morning Light", Sun],
              [true, "Evening Ambience", Moon],
            ].map(([value, label, Icon]) => {
              const active = night === value;
              return (
                <button
                  key={label}
                  type="button"
                  onClick={() => setNight(value)}
                  aria-pressed={active}
                  className={`flex items-center gap-2 rounded-full px-3.5 py-2 text-xs font-medium transition sm:text-sm ${
                    active
                      ? "bg-white text-neutral-900 shadow-sm"
                      : "text-white/90 hover:bg-white/10"
                  }`}
                >
                  <Icon size={15} />
                  {label}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
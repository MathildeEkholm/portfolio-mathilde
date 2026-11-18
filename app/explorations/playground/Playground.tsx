"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Arrow, greenmobilityScreens, techbbqScreens } from "../parts";

type Info = {
  id: number;
  title: string;
  tagline?: string;
  description: string;
  meta: string;
};

type Layer = {
  src: string;
  alt: string;
  kind: "desktop" | "phone";
  /* position and width as % of the stage */
  left: number;
  top: number;
  width: number;
  /* how far it drifts with the pointer: 0 = still, 2 = a lot */
  depth: number;
  rotate: number;
  z: number;
};

const LAYERS: Record<"techbbq" | "greenmobility", Layer[]> = {
  techbbq: [
    { ...techbbqScreens.onboarding, kind: "desktop", left: 58, top: 2, width: 36, depth: 0.4, rotate: 3, z: 1 },
    { ...techbbqScreens.handbook, kind: "desktop", left: 0, top: 26, width: 40, depth: 0.7, rotate: -4, z: 2 },
    { ...techbbqScreens.home, kind: "desktop", left: 22, top: 10, width: 60, depth: 1.1, rotate: -1, z: 3 },
    { ...techbbqScreens.tools, kind: "desktop", left: 54, top: 52, width: 44, depth: 1.8, rotate: 2, z: 4 },
  ],
  greenmobility: [
    { ...greenmobilityScreens.compare, kind: "phone", left: 30, top: 0, width: 19, depth: 0.4, rotate: -2, z: 1 },
    { ...greenmobilityScreens.radar, kind: "phone", left: 70, top: 16, width: 19, depth: 0.6, rotate: 5, z: 1 },
    { ...greenmobilityScreens.findCar, kind: "phone", left: 10, top: 14, width: 23, depth: 1, rotate: -7, z: 2 },
    { ...greenmobilityScreens.inTrip, kind: "phone", left: 44, top: 8, width: 27, depth: 1.7, rotate: 3, z: 3 },
  ],
};

const KEYS = ["techbbq", "greenmobility"] as const;

// Concept 2: the products are the composition. Real screens float at
// different depths and drift with the pointer; choosing the other project
// re-stages the scene, desktop screens lifting away as phones rise in.
// Copy and links live in a steady column beside the stage so the play never
// gets in the way of reading or navigating.
export default function Playground({ projects }: { projects: [Info, Info] }) {
  const [active, setActive] = useState(0);
  const stageRef = useRef<HTMLDivElement>(null);

  // pointer parallax via CSS variables, so moving the mouse never re-renders
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduced) return;

    const onMove = (event: PointerEvent) => {
      const rect = stage.getBoundingClientRect();
      const px = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      const py = ((event.clientY - rect.top) / rect.height) * 2 - 1;
      stage.style.setProperty("--px", Math.max(-1, Math.min(1, px)).toFixed(3));
      stage.style.setProperty("--py", Math.max(-1, Math.min(1, py)).toFixed(3));
    };
    const onLeave = () => {
      stage.style.setProperty("--px", "0");
      stage.style.setProperty("--py", "0");
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    stage.addEventListener("pointerleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      stage.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  const info = projects[active];
  const isBbq = active === 0;

  return (
    <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-8">
      {/* steady column: project switch, copy, links */}
      <div className="lg:col-span-4 lg:pt-6">
        <div role="tablist" aria-label="Featured projects" className="flex flex-col gap-1">
          {projects.map((project, i) => {
            const selected = i === active;
            return (
              <button
                key={project.id}
                role="tab"
                id={`tab-${project.id}`}
                aria-selected={selected}
                aria-controls="playground-panel"
                onClick={() => setActive(i)}
                className={`group flex cursor-pointer items-baseline gap-4 rounded-xl px-3 py-2 text-left transition-colors duration-300 ${
                  selected ? "bg-surface ring-1 ring-line-soft" : "hover:bg-surface/60"
                }`}
              >
                <span
                  className={`text-xs font-semibold tabular-nums ${
                    selected ? (i === 0 ? "text-bbq" : "text-gm") : "text-ink-subtle"
                  }`}
                >
                  0{i + 1}
                </span>
                <span
                  className={`text-2xl font-bold tracking-[-0.02em] transition-colors duration-300 sm:text-3xl ${
                    selected ? "text-ink-strong" : "text-ink-subtle group-hover:text-ink-muted"
                  }`}
                >
                  {project.title}
                </span>
              </button>
            );
          })}
        </div>

        {/* key forces a fresh fade-in whenever the project changes */}
        <div
          key={info.id}
          id="playground-panel"
          role="tabpanel"
          aria-labelledby={`tab-${info.id}`}
          className="mt-8 px-3 motion-safe:animate-[pg-fade_500ms_ease-out]"
        >
          <p className={`text-xs font-medium tracking-[0.12em] uppercase ${isBbq ? "text-bbq" : "text-gm"}`}>
            {info.meta}
          </p>
          {info.tagline && (
            <p className="mt-3 text-2xl font-semibold leading-snug tracking-[-0.01em] text-ink-strong">
              {info.tagline}
            </p>
          )}
          <p className="mt-3 text-base leading-relaxed text-ink-subtle">{info.description}.</p>
          <Link
            href={`/projects/${info.id}`}
            className={`group mt-6 inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold text-white transition-transform duration-300 hover:-translate-y-0.5 motion-reduce:transition-none ${
              isBbq ? "bg-[#191919] dark:bg-[#2a2a2a]" : "bg-[#2d7f27]"
            }`}
          >
            Read the case study
            <Arrow className={`transition-transform duration-300 group-hover:translate-x-1 ${isBbq ? "text-[#ff8a3d]" : ""}`} />
          </Link>
          <p className="mt-8 hidden text-xs text-ink-subtle lg:block">
            Move your pointer over the screens · switch projects above
          </p>
        </div>
      </div>

      {/* the stage */}
      <Link
        href={`/projects/${info.id}`}
        aria-label={`Open the ${info.title} case study`}
        className="relative block lg:col-span-8"
      >
        <div
          ref={stageRef}
          className="relative aspect-[4/3.4] w-full [--px:0] [--py:0] sm:aspect-[16/12]"
        >
          {/* soft glow in the active project's colour */}
          <div
            aria-hidden
            className={`absolute inset-[8%] rounded-full blur-3xl transition-colors duration-700 ${
              isBbq ? "bg-bbq-display/15" : "bg-gm-display/15"
            }`}
          />

          {KEYS.map((key, projectIndex) =>
            LAYERS[key].map((layer, i) => {
              const shown = projectIndex === active;
              // leaving: desktop screens lift up and away, phones sink; entering: the reverse
              const away = key === "techbbq" ? "translateY(-18%) scale(0.86)" : "translateY(22%) scale(0.9)";
              return (
                <div
                  key={layer.src}
                  aria-hidden={!shown}
                  className="group/layer absolute transition-[transform,opacity] duration-700 ease-[cubic-bezier(0.2,0.7,0.2,1)] motion-reduce:transition-none"
                  style={{
                    left: `${layer.left}%`,
                    top: `${layer.top}%`,
                    width: `${layer.width}%`,
                    zIndex: layer.z + (shown ? 10 : 0),
                    opacity: shown ? 1 : 0,
                    pointerEvents: shown ? "auto" : "none",
                    transitionDelay: `${(shown ? 120 : 0) + i * 60}ms`,
                    transform: `translate3d(calc(var(--px) * ${layer.depth * 16}px), calc(var(--py) * ${layer.depth * 12}px), 0) rotate(${layer.rotate}deg) ${shown ? "" : away}`,
                  }}
                >
                  <div className="transition-transform duration-300 ease-out group-hover/layer:-translate-y-2 group-hover/layer:scale-[1.03] motion-reduce:transition-none">
                    {layer.kind === "desktop" ? (
                      <div className="overflow-hidden rounded-lg shadow-[0_2px_4px_rgba(0,0,0,0.06),0_24px_48px_-20px_rgba(0,0,0,0.4)] ring-1 ring-black/5 dark:ring-white/10">
                        <Image
                          src={layer.src}
                          alt={shown ? layer.alt : ""}
                          width={2880}
                          height={1800}
                          sizes="(min-width: 1024px) 480px, 60vw"
                          className="h-auto w-full"
                        />
                      </div>
                    ) : (
                      <div className="rounded-[1.6rem] bg-[#1c1c1e] p-[5px] shadow-[0_2px_4px_rgba(0,0,0,0.06),0_24px_48px_-16px_rgba(0,0,0,0.4)] sm:rounded-[2.2rem] sm:p-[7px] dark:ring-1 dark:ring-white/10">
                        <div className="relative aspect-[804/1748] overflow-hidden rounded-[1.3rem] bg-white sm:rounded-[1.8rem]">
                          <Image
                            src={layer.src}
                            alt={shown ? layer.alt : ""}
                            fill
                            sizes="(min-width: 1024px) 200px, 25vw"
                            className="object-cover object-top"
                          />
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              );
            }),
          )}
        </div>
      </Link>
    </div>
  );
}

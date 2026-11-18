"use client";

import { useState, useSyncExternalStore } from "react";

/* Phones render the drawing at ~350px wide, which would shrink 13-unit labels
   to about 8px. Below md the map widens its drawing area and enlarges its
   labels so they land around 11px. The server renders the desktop version. */
const COMPACT = "(max-width: 767px)";
const subscribe = (onChange: () => void) => {
  const mq = window.matchMedia(COMPACT);
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
};
const useCompact = () =>
  useSyncExternalStore(subscribe, () => window.matchMedia(COMPACT).matches, () => false);

/*
 * Three interconnected perspectives, drawn as concentric layers rather than a
 * sequence of steps: the system around the edge, the connections between its
 * parts in the middle, and what gets made at the centre.
 *
 * Everything is labelled and visible by default, so the map reads without any
 * interaction. Hovering, tapping or tabbing to a perspective in the list
 * (or hovering its layer) brings that layer forward and quiets the others.
 * The list is the accessible version; the drawing is decorative.
 */

const perspectives = [
  {
    n: 1,
    title: "Understand the system",
    body: "Explore people, processes, technologies and context.",
  },
  {
    n: 2,
    title: "Connect the dots",
    body: "Identify relationships, patterns and tensions.",
  },
  {
    n: 3,
    title: "Make it tangible",
    body: "Translate insights into design concepts, prototypes and tested experiences.",
  },
];

const C = 200; // centre of the drawing
const R_OUTER = 165;
const R_MIDDLE = 108;
const R_CORE = 56;

const at = (r: number, deg: number) => {
  const rad = (deg * Math.PI) / 180;
  return { x: C + r * Math.cos(rad), y: C + r * Math.sin(rad) };
};

/* the system's parts, on the outer ring */
const parts = [
  { label: "People", deg: -90, anchor: "middle" as const, dx: 0, dy: -14 },
  { label: "Technologies", deg: 0, anchor: "start" as const, dx: 12, dy: 4 },
  { label: "Context", deg: 90, anchor: "middle" as const, dx: 0, dy: 24 },
  { label: "Processes", deg: 180, anchor: "end" as const, dx: -12, dy: 4 },
];

/* what connecting them reveals, on the middle ring */
const findings = [
  { label: "Relationships", deg: -140, anchor: "start" as const, dx: 10, dy: 14 },
  { label: "Patterns", deg: -40, anchor: "end" as const, dx: -10, dy: 14 },
  { label: "Tensions", deg: 90, anchor: "middle" as const, dx: 0, dy: -12 },
];

/* which part feeds which finding: the dots being connected */
const threads: [number, number][] = [
  [0, 0], [0, 1], [3, 0], [3, 2], [1, 1], [1, 2], [2, 2], [2, 0],
];

export default function SystemsMap() {
  const [active, setActive] = useState<number | null>(null);
  const compact = useCompact();
  // label sizes in drawing units; compact sizes offset the narrower render
  const size = compact
    ? { part: 20, finding: 19, core: 17, badge: 14 }
    : { part: 13, finding: 12, core: 13, badge: 11 };

  // full strength when nothing is chosen; otherwise the chosen layer leads
  const layer = (n: number) =>
    `transition-opacity duration-300 motion-reduce:transition-none ${
      active === null || active === n ? "opacity-100" : "opacity-20"
    }`;

  const outer = parts.map((p) => at(R_OUTER, p.deg));
  const middle = findings.map((f) => at(R_MIDDLE, f.deg));

  return (
    <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-12 md:gap-6">
      <div className="md:col-span-7">
        <svg
          viewBox={compact ? "-105 -25 620 460" : "-70 -20 540 450"}
          className="mx-auto h-auto w-full max-w-[520px]"
          aria-hidden="true"
        >
          {/* 2 · connect the dots: the band, the threads and what they reveal */}
          <g className={layer(2)} onMouseEnter={() => setActive(2)} onMouseLeave={() => setActive(null)}>
            <circle cx={C} cy={C} r={R_MIDDLE + 26} className="fill-brand-muted/50" />
            {threads.map(([p, f]) => (
              <line
                key={`${p}-${f}`}
                x1={outer[p].x}
                y1={outer[p].y}
                x2={middle[f].x}
                y2={middle[f].y}
                className="stroke-brand/40"
                strokeWidth={1}
              />
            ))}
            {findings.map((f, i) => {
              // At compact sizes the two upper labels would meet in the
              // middle, so they point outward instead of inward.
              const out = compact && i < 2;
              const anchor = out ? (i === 0 ? "end" : "start") : f.anchor;
              const dx = out ? (i === 0 ? -10 : 10) : f.dx;
              const dy = out ? -8 : f.dy;
              return (
              <g key={f.label}>
                <circle cx={middle[i].x} cy={middle[i].y} r={4} className="fill-brand" />
                <text
                  x={middle[i].x + dx}
                  y={middle[i].y + dy}
                  textAnchor={anchor}
                  className="fill-ink-muted"
                  style={{ fontSize: size.finding }}
                >
                  {f.label}
                </text>
              </g>
              );
            })}
            <circle cx={at(R_MIDDLE + 26, -165).x} cy={at(R_MIDDLE + 26, -165).y} r={10} className="fill-surface stroke-brand" />
            <text x={at(R_MIDDLE + 26, -165).x} y={at(R_MIDDLE + 26, -165).y + 4} textAnchor="middle" className="fill-brand font-semibold" style={{ fontSize: size.badge }}>
              2
            </text>
          </g>

          {/* 1 · understand the system: the outer ring and its parts */}
          <g className={layer(1)} onMouseEnter={() => setActive(1)} onMouseLeave={() => setActive(null)}>
            <circle cx={C} cy={C} r={R_OUTER} className="fill-none stroke-ink-strong/30" strokeDasharray="3 5" />
            {parts.map((p, i) => (
              <g key={p.label}>
                <circle cx={outer[i].x} cy={outer[i].y} r={6} className="fill-surface stroke-ink-strong" strokeWidth={1.5} />
                <text
                  x={outer[i].x + p.dx}
                  y={outer[i].y + p.dy}
                  textAnchor={p.anchor}
                  className="fill-ink-strong font-semibold"
                  style={{ fontSize: size.part }}
                >
                  {p.label}
                </text>
              </g>
            ))}
            <circle cx={at(R_OUTER, -128).x} cy={at(R_OUTER, -128).y} r={10} className="fill-surface stroke-brand" />
            <text x={at(R_OUTER, -128).x} y={at(R_OUTER, -128).y + 4} textAnchor="middle" className="fill-brand font-semibold" style={{ fontSize: size.badge }}>
              1
            </text>
          </g>

          {/* 3 · make it tangible: the solid core everything feeds */}
          <g className={layer(3)} onMouseEnter={() => setActive(3)} onMouseLeave={() => setActive(null)}>
            <circle cx={C} cy={C} r={R_CORE} className="fill-brand" />
            <text x={C} y={C - 2} textAnchor="middle" className="fill-surface font-semibold" style={{ fontSize: size.core }}>
              Make it
            </text>
            <text x={C} y={C + size.core + 4} textAnchor="middle" className="fill-surface font-semibold" style={{ fontSize: size.core }}>
              tangible
            </text>
            <text x={C} y={C - size.core - 11} textAnchor="middle" className="fill-surface/80 font-semibold" style={{ fontSize: size.badge - 1 }}>
              3
            </text>
          </g>
        </svg>
      </div>

      {/* the readable version of the map, and its controls */}
      <ol className="space-y-1 md:col-span-5">
        {perspectives.map((p) => {
          const on = active === p.n;
          return (
            <li key={p.n}>
              <button
                type="button"
                aria-pressed={on}
                onMouseEnter={() => setActive(p.n)}
                onMouseLeave={() => setActive(null)}
                onFocus={() => setActive(p.n)}
                onBlur={() => setActive(null)}
                /* select, never toggle: hover and focus have usually selected it
                   already, and a toggle would undo them on the same click */
                onClick={() => setActive(p.n)}
                className={`grid w-full cursor-pointer grid-cols-[2rem_1fr] gap-3 border-l-2 py-3 pr-2 pl-4 text-left transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand ${
                  on ? "border-brand bg-brand-muted/40" : "border-line"
                }`}
              >
                <span className="pt-0.5 text-xs font-semibold text-brand tabular-nums">0{p.n}</span>
                <span>
                  <span className="block text-base font-semibold text-ink-strong">{p.title}</span>
                  <span className="mt-1 block text-sm leading-relaxed text-ink-muted">{p.body}</span>
                </span>
              </button>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

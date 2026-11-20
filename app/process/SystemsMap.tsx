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
 * Three perspectives on one interconnected system, drawn as concentric layers
 * rather than a sequence of steps: the system's parts around the edge, what
 * connecting them reveals in the band, and what gets made at the core. Threads
 * (parts to findings) and spokes (findings to the core) wire every layer to its
 * neighbours, and they never fade.
 *
 * The default is a neutral overview: everything labelled and fully visible.
 * Selecting a perspective in the list (or hovering it, or its layer, as a
 * preview) brings that layer forward together with the connections it shares;
 * layers next to it stay fairly present, the far one steps back further, but
 * nothing disappears. Selecting it again returns to the overview. The list is
 * the accessible version; the drawing is decorative.
 */

const perspectives = [
  {
    n: 1,
    title: "Understand the system",
    body: "Explore users, behaviours, needs and the wider context through qualitative research.",
  },
  {
    n: 2,
    title: "Connect the dots",
    body: "Synthesise findings to uncover relationships, patterns, tensions and opportunities.",
  },
  {
    n: 3,
    title: "Make it tangible",
    body: "Translate insights into design principles, concepts and prototypes that can be evaluated with users.",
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
  /* below and to the right of its marker, clear of the threads and its spoke */
  { label: "Tensions", deg: 90, anchor: "start" as const, dx: 10, dy: 18 },
];

/* which part feeds which finding: the dots being connected */
const threads: [number, number][] = [
  [0, 0], [0, 1], [3, 0], [3, 2], [1, 1], [1, 2], [2, 2], [2, 0],
];

export default function SystemsMap() {
  // The overview (nothing selected) is the default. A click selects a
  // perspective and a second click on it returns to the overview; hovering
  // only previews, so it never fights the toggle.
  const [selected, setSelected] = useState<number | null>(null);
  const [preview, setPreview] = useState<number | null>(null);
  // After a click, that item ignores hover until the pointer leaves it, so
  // clicking a selected perspective visibly returns to the overview instead
  // of the hover preview immediately lighting it up again.
  const [quiet, setQuiet] = useState<number | null>(null);
  const active = preview ?? selected;
  const setActive = setPreview;
  const toggle = (n: number) => {
    setQuiet(n);
    setPreview(null);
    setSelected((current) => (current === n ? null : n));
  };
  const compact = useCompact();
  // label sizes in drawing units; compact sizes offset the narrower render
  const size = compact
    ? { part: 20, finding: 19, core: 17 }
    : { part: 13, finding: 12, core: 13 };

  // Nothing chosen: everything at full strength. Otherwise the chosen layer
  // leads, its neighbour stays fairly present and the far layer steps back,
  // so the whole system stays recognisable in every state. (Layers 1 and 3
  // only meet through 2, which neighbours both.)
  const layer = (n: number) => {
    const level =
      active === null || active === n
        ? "opacity-100"
        : Math.abs(active - n) === 1
          ? "opacity-70"
          : "opacity-45";
    return `transition-opacity duration-300 motion-reduce:transition-none ${level}`;
  };
  const on = (n: number) => active === n;
  const ease = "transition-all duration-300 motion-reduce:transition-none";

  // threads belong to the outer ring and the band, spokes to the band and the
  // core: each perspective lights the connections it shares with its neighbours
  const threadsLit = active === 1 || active === 2;
  const spokesLit = active === 2 || active === 3;

  const outer = parts.map((p) => at(R_OUTER, p.deg));
  const middle = findings.map((f) => at(R_MIDDLE, f.deg));
  const coreEdge = findings.map((f) => at(R_CORE + 3, f.deg));

  return (
    <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-12 md:gap-6">
      <div className="md:col-span-7">
        <svg
          viewBox={compact ? "-105 -25 620 460" : "-70 -20 540 450"}
          className="mx-auto h-auto w-full max-w-[520px]"
          aria-hidden="true"
        >
          {/* 2 · the band, drawn first so the connections sit on top of it */}
          <g className={layer(2)} onMouseEnter={() => setActive(2)} onMouseLeave={() => setActive(null)}>
            <circle cx={C} cy={C} r={R_MIDDLE + 26} className="fill-brand-muted/50" />
          </g>

          {/* the system's wiring: never faded, lit where the chosen
              perspective reaches into its neighbours */}
          <g>
            {threads.map(([p, f]) => (
              <line
                key={`t-${p}-${f}`}
                x1={outer[p].x}
                y1={outer[p].y}
                x2={middle[f].x}
                y2={middle[f].y}
                className={`${ease} ${threadsLit ? "stroke-brand/80" : "stroke-brand/35"}`}
                strokeWidth={threadsLit ? 1.5 : 1}
              />
            ))}
            {findings.map((f, i) => (
              <line
                key={`s-${f.label}`}
                x1={middle[i].x}
                y1={middle[i].y}
                x2={coreEdge[i].x}
                y2={coreEdge[i].y}
                className={`${ease} ${spokesLit ? "stroke-brand/80" : "stroke-brand/35"}`}
                strokeWidth={spokesLit ? 1.5 : 1}
                strokeDasharray="3 3"
              />
            ))}
          </g>

          {/* 2 · connect the dots: what connecting the parts reveals */}
          <g className={layer(2)} onMouseEnter={() => setActive(2)} onMouseLeave={() => setActive(null)}>
            {findings.map((f, i) => {
              // The two upper labels point outward, away from the core and its
              // spokes; inward they would meet in the middle on phones.
              const out = i < 2;
              const anchor = out ? (i === 0 ? "end" : "start") : f.anchor;
              const dx = out ? (i === 0 ? -10 : 10) : f.dx;
              const dy = out ? -8 : f.dy;
              return (
              <g key={f.label}>
                <circle cx={middle[i].x} cy={middle[i].y} r={on(2) ? 5.5 : 4} className={`fill-brand ${ease}`} />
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
          </g>

          {/* 1 · understand the system: the outer ring and its parts */}
          <g className={layer(1)} onMouseEnter={() => setActive(1)} onMouseLeave={() => setActive(null)}>
            <circle
              cx={C}
              cy={C}
              r={R_OUTER}
              className={`fill-none ${ease} ${on(1) ? "stroke-brand" : "stroke-ink-strong/30"}`}
              strokeWidth={on(1) ? 1.5 : 1}
              strokeDasharray={on(1) ? undefined : "3 5"}
            />
            {parts.map((p, i) => (
              <g key={p.label}>
                <circle
                  cx={outer[i].x}
                  cy={outer[i].y}
                  r={6}
                  className={`${ease} ${on(1) ? "fill-brand-muted stroke-brand" : "fill-surface stroke-ink-strong"}`}
                  strokeWidth={1.5}
                />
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
          </g>

          {/* 3 · make it tangible: the solid core everything feeds */}
          <g className={layer(3)} onMouseEnter={() => setActive(3)} onMouseLeave={() => setActive(null)}>
            {/* a halo marks the core when it is the chosen layer */}
            <circle
              cx={C}
              cy={C}
              r={R_CORE + 8}
              className={`fill-none stroke-brand ${ease} ${on(3) ? "opacity-100" : "opacity-0"}`}
              strokeWidth={1.5}
            />
            <circle cx={C} cy={C} r={R_CORE} className="fill-brand" />
            <text x={C} y={C - 2} textAnchor="middle" className="fill-surface font-semibold" style={{ fontSize: size.core }}>
              Design
            </text>
            <text x={C} y={C + size.core + 4} textAnchor="middle" className="fill-surface font-semibold" style={{ fontSize: size.core }}>
              decisions
            </text>
          </g>
        </svg>
      </div>

      {/* the readable version of the map, and its controls */}
      <ol className="space-y-1 md:col-span-5">
        {perspectives.map((p) => {
          // highlighted while previewed or selected; "pressed" only when selected
          const on = active === p.n;
          return (
            <li key={p.n}>
              <button
                type="button"
                aria-pressed={selected === p.n}
                onMouseEnter={() => {
                  if (quiet !== p.n) setPreview(p.n);
                }}
                onMouseLeave={() => {
                  setPreview(null);
                  setQuiet(null);
                }}
                /* click, Enter or Space selects; doing it again returns to the
                   overview */
                onClick={() => toggle(p.n)}
                className={`grid w-full cursor-pointer grid-cols-[2rem_1fr] gap-3 border-l-2 py-3 pr-2 pl-4 text-left transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand ${
                  on ? "border-brand bg-brand-muted/40" : "border-line"
                }`}
              >
                {/* the numbering lives here, in the navigation, not in the drawing */}
                <span
                  aria-hidden
                  className={`mt-0.5 flex h-6 w-6 items-center justify-center rounded-full border-[1.5px] border-brand text-[11px] font-semibold tabular-nums transition-colors duration-300 motion-reduce:transition-none ${
                    on ? "bg-brand text-surface" : "text-brand"
                  }`}
                >
                  {p.n}
                </span>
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

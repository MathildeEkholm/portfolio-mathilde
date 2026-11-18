import Link from "next/link";
import SiteHeader from "../../components/SiteHeader";
import { projectList, projects } from "../../projects/data";
import { Arrow, Phone, Screen, greenmobilityScreens, techbbqScreens } from "../parts";

export const metadata = { title: "Concept 3 · Bold & Unconventional" };

const techbbq = projects["5"];
const greenmobility = projects["4"];
const pad = (n: number) => String(n).padStart(2, "0");

/* metadata set as an index: label column, value column, hairlines between */
function Index({
  rows,
  tone,
}: {
  rows: [string, string][];
  tone: "dark" | "light";
}) {
  const line = tone === "dark" ? "divide-white/15 border-white/15" : "divide-line border-line";
  const label = tone === "dark" ? "text-white/50" : "text-ink-subtle";
  const value = tone === "dark" ? "text-white" : "text-ink-strong";
  return (
    <dl className={`divide-y border-y text-sm ${line}`}>
      {rows.map(([k, v]) => (
        <div key={k} className="grid grid-cols-[7.5rem_1fr] gap-4 py-2.5">
          <dt className={`text-[0.7rem] font-semibold tracking-[0.14em] uppercase ${label}`}>{k}</dt>
          <dd className={value}>{v}</dd>
        </div>
      ))}
    </dl>
  );
}

// Concept 3: the grid is the design. Column lines are left visible, numbers
// are set larger than titles, metadata reads like an index, and each project
// takes over the full width in its own colour. Graphic, loud, still ordered.
export default function Bold() {
  const disciplines = techbbq.focus ?? [];

  return (
    <main className="flex min-h-screen flex-col">
      <SiteHeader />

      <section className="relative bg-surface pt-32 sm:pt-40">
        {/* exposed 12-column grid, drawn behind the whole section */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 mx-auto max-w-6xl px-5 sm:px-8"
        >
          <div className="grid h-full grid-cols-4 border-x border-line-soft md:grid-cols-12">
            {Array.from({ length: 12 }, (_, i) => (
              <span
                key={i}
                className={`border-line-soft ${i > 0 ? "border-l" : ""} ${i >= 4 ? "hidden md:block" : ""}`}
              />
            ))}
          </div>
        </div>

        <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
          <h2 className="flex items-start gap-3 text-[clamp(3rem,10vw,8.5rem)] leading-[0.85] font-black tracking-[-0.05em] text-brand uppercase">
            <span>
              Selected
              <br />
              work
            </span>
            <span className="mt-2 text-[0.22em] tracking-normal text-brand-soft tabular-nums">
              ({pad(2)})
            </span>
          </h2>
        </div>

        {/* ───────── 01 TechBBQ: full-bleed black band ───────── */}
        <article className="relative mt-20 bg-[#191919] text-white">
          {/* the numeral is bigger than the title and cropped by the band; only
              this layer clips, so the screenshot below can still hang out */}
          <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
            <div className="relative mx-auto h-full max-w-6xl">
              <span className="absolute -bottom-[0.2em] -left-[0.02em] select-none text-[clamp(14rem,40vw,34rem)] leading-none font-black tracking-[-0.08em] text-[#ff8a3d] opacity-90">
                01
              </span>
            </div>
          </div>

          <div className="relative mx-auto grid max-w-6xl grid-cols-1 gap-10 px-5 pt-14 sm:px-8 md:grid-cols-12 md:gap-6 md:pt-20">

            <div className="relative md:col-span-7">
              <p className="text-xs font-semibold tracking-[0.16em] text-[#ff8a3d] uppercase">
                Case 01 / Featured
              </p>
              <h3 className="mt-5 text-[clamp(3rem,8vw,6.5rem)] leading-[0.86] font-black tracking-[-0.05em] uppercase">
                <Link href="/projects/5" className="hover:opacity-85">
                  TechBBQ
                  <span className="block text-[#ff8a3d]">Tool Hub</span>
                </Link>
              </h3>
              <p className="mt-6 max-w-md text-lg leading-relaxed text-white/75">
                {techbbq.tagline} {techbbq.description}.
              </p>
            </div>

            <div className="relative md:col-span-5 md:pt-2">
              <Index
                tone="dark"
                rows={[
                  ["Client", "TechBBQ"],
                  ["Role", (techbbq.role ?? []).join(", ")],
                  ["Context", techbbq.engagement ?? ""],
                  ["Method", disciplines.slice(0, 3).join(" · ")],
                  ["Outcome", "SUS 86.9 (industry avg. 68)"],
                ]}
              />
              <Link
                href="/projects/5"
                className="group mt-8 inline-flex items-center gap-3 bg-[#ff8a3d] px-5 py-3 text-sm font-bold tracking-[0.06em] text-[#191919] uppercase transition-colors duration-200 hover:bg-white"
              >
                Read case 01
                <Arrow className="transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none" />
              </Link>
            </div>

            {/* the screenshot hangs off the band's lower edge */}
            <Link
              href="/projects/5"
              className="group relative md:col-span-8 md:col-start-5 md:mt-6"
              tabIndex={-1}
            >
              <Screen
                {...techbbqScreens.home}
                priority
                sizes="(min-width: 1024px) 720px, 100vw"
                className="translate-y-[18%] transition-transform duration-500 group-hover:translate-y-[16%] motion-reduce:transition-none"
              />
            </Link>
          </div>
        </article>

        {/* ticker: the disciplines as a moving graphic band */}
        <div className="relative z-10 mt-[7vw] overflow-hidden border-y-2 border-[#191919] bg-bbq-display py-3 dark:border-white/20">
          <p className="sr-only">Disciplines: {disciplines.join(", ")}</p>
          <div
            aria-hidden
            className="flex w-max motion-safe:animate-[bold-ticker_32s_linear_infinite]"
          >
            {[0, 1].map((copy) => (
              <span
                key={copy}
                className="flex shrink-0 items-center gap-8 pr-8 text-lg font-black tracking-[0.04em] whitespace-nowrap text-[#191919] uppercase"
              >
                {[...disciplines, ...disciplines].map((d, i) => (
                  <span key={`${d}-${i}`} className="flex items-center gap-8">
                    {d}
                    <span className="text-white">✦</span>
                  </span>
                ))}
              </span>
            ))}
          </div>
        </div>

        {/* ───────── 02 GreenMobility ───────── */}
        <article className="relative mx-auto mt-24 max-w-6xl px-5 pb-10 sm:px-8 md:mt-32">
          <span
            aria-hidden
            /* sits behind the phone row, never behind running text */
            className="pointer-events-none absolute right-2 bottom-0 select-none text-[clamp(10rem,30vw,26rem)] leading-[0.8] font-black tracking-[-0.08em] text-transparent [-webkit-text-stroke:2px_var(--gm-display)] opacity-50"
          >
            02
          </span>

          <div className="relative grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-6">
            <div className="md:col-span-6">
              <p className="text-xs font-semibold tracking-[0.16em] text-gm uppercase">
                Case 02 / {greenmobility.category}
              </p>
              <h3 className="mt-5 text-[clamp(3rem,9vw,7rem)] leading-[0.84] font-black tracking-[-0.05em] text-gm-display uppercase">
                <Link href="/projects/4" className="hover:opacity-85">
                  Green
                  <br />
                  Mobility
                </Link>
              </h3>
            </div>
            <div className="md:col-span-5 md:col-start-8 md:pt-8">
              <p className="text-2xl font-bold tracking-[-0.02em] text-ink-strong">
                {greenmobility.tagline}
              </p>
              <p className="mt-3 text-base leading-relaxed text-ink-subtle">
                {greenmobility.description}.
              </p>
              <div className="mt-6">
                <Index
                  tone="light"
                  rows={[
                    ["Context", greenmobility.engagement ?? ""],
                    ["Role", (greenmobility.role ?? []).join(", ")],
                    ["Year", greenmobility.year],
                  ]}
                />
              </div>
              <Link
                href="/projects/4"
                className="group mt-8 inline-flex items-center gap-3 bg-gm px-5 py-3 text-sm font-bold tracking-[0.06em] text-white uppercase transition-colors duration-200 hover:bg-[#191919] dark:text-[#0c1413] dark:hover:bg-white"
              >
                Read case 02
                <Arrow className="transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none" />
              </Link>
            </div>
          </div>

          {/* three screens locked to the column grid, numbered like figures */}
          <Link
            href="/projects/4"
            tabIndex={-1}
            className="group relative mt-16 grid grid-cols-3 gap-4 md:grid-cols-12 md:gap-6"
          >
            {[
              { ...greenmobilityScreens.findCar, n: "02.1", label: "Before trip", col: "md:col-span-3 md:col-start-2 md:mt-20" },
              { ...greenmobilityScreens.compare, n: "02.2", label: "Compare", col: "md:col-span-3 md:col-start-5 md:mt-10" },
              { ...greenmobilityScreens.inTrip, n: "02.3", label: "In trip", col: "md:col-span-3 md:col-start-8" },
            ].map((screen) => (
              <figure key={screen.n} className={screen.col}>
                <Phone
                  src={screen.src}
                  alt={screen.alt}
                  className="mx-auto max-w-[220px] transition-transform duration-500 group-hover:-translate-y-1.5 motion-reduce:transition-none"
                />
                <figcaption className="mx-auto mt-4 flex max-w-[220px] items-baseline justify-between border-t border-line pt-2 text-[0.7rem] font-semibold tracking-[0.12em] uppercase">
                  <span className="text-gm">{screen.n}</span>
                  <span className="text-ink-subtle">{screen.label}</span>
                </figcaption>
              </figure>
            ))}
          </Link>
        </article>

        {/* ───────── index link ───────── */}
        <Link
          href="/projects"
          className="group relative mt-24 block border-y-2 border-brand bg-surface transition-colors duration-300 hover:bg-brand"
        >
          <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-5 py-8 sm:px-8 sm:py-10">
            <span className="flex items-baseline gap-4 text-[clamp(2rem,6vw,4.5rem)] leading-none font-black tracking-[-0.04em] text-brand uppercase transition-colors duration-300 group-hover:text-surface">
              All projects
              <span className="text-[0.35em] tracking-normal tabular-nums">({pad(projectList.length)})</span>
            </span>
            <Arrow
              size={48}
              className="shrink-0 text-brand transition-[color,transform] duration-300 group-hover:translate-x-2 group-hover:text-surface motion-reduce:transition-none"
            />
          </div>
        </Link>
        <div className="h-32" />
      </section>
    </main>
  );
}

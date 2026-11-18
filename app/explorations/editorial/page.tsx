import Link from "next/link";
import SiteHeader from "../../components/SiteHeader";
import { projects } from "../../projects/data";
import { Arrow, Phone, Screen, greenmobilityScreens, techbbqScreens } from "../parts";

export const metadata = { title: "Concept 1 · Experimental Editorial" };

const techbbq = projects["5"];
const greenmobility = projects["4"];

// Concept 1: type leads. Each case is set as a magazine spread: an oversized
// headline the work tucks under, metadata turned on its side, a pull-statistic,
// figure captions. The two spreads use different rhythms so they never read as
// a repeated template.
export default function Editorial() {
  return (
    <main className="flex min-h-screen flex-col">
      <SiteHeader />

      <section className="bg-surface pt-32 pb-40 sm:pt-40">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          {/* masthead: a rule with the section's own metadata */}
          <div className="flex items-baseline justify-between border-b border-ink-strong/80 pb-3 text-xs font-medium tracking-[0.12em] text-ink-strong uppercase">
            <span>Selected work</span>
            <span className="text-ink-subtle">Two cases · 2026</span>
          </div>

          {/* ───────────── 01 TechBBQ ───────────── */}
          <article className="relative mt-14 sm:mt-20">
            {/* outlined index numeral, set behind everything as texture */}
            <span
              aria-hidden
              className="pointer-events-none absolute -top-6 right-0 select-none text-[clamp(8rem,26vw,20rem)] leading-none font-bold tracking-[-0.06em] text-transparent [-webkit-text-stroke:1.5px_var(--bbq-display)] opacity-40"
            >
              01
            </span>

            <p className="relative text-sm font-medium tracking-[0.12em] text-bbq uppercase">
              01 <span aria-hidden>—</span> Featured case
            </p>
            <h2 className="relative z-10 mt-4 text-[clamp(3.25rem,11vw,9.5rem)] leading-[0.86] font-bold tracking-[-0.045em] text-ink-strong">
              <Link href="/projects/5" className="hover:opacity-90">
                TechBBQ
                <span className="block pl-[14%] text-bbq-display">Tool Hub</span>
              </Link>
            </h2>

            <div className="relative mt-8 grid grid-cols-1 gap-8 md:-mt-[3.5vw] md:grid-cols-12 md:gap-6 lg:-mt-12">
              {/* metadata turned on its side, reading bottom to top */}
              <p className="text-xs font-medium tracking-[0.14em] text-ink-subtle uppercase md:col-span-1 md:col-start-2 md:self-end md:[writing-mode:vertical-rl] md:rotate-180">
                {techbbq.engagement} — {techbbq.year}
              </p>
              <Link
                href="/projects/5"
                className="group md:col-span-9 md:col-start-4"
              >
                <Screen
                  {...techbbqScreens.home}
                  priority
                  sizes="(min-width: 1024px) 860px, 100vw"
                  className="transition-transform duration-700 ease-out group-hover:-translate-y-1 motion-reduce:transition-none"
                />
                <p className="mt-3 text-xs text-ink-subtle">
                  <span className="font-semibold text-ink-strong">Fig. 1</span> Home: what needs my attention?
                </p>
              </Link>
            </div>

            <div className="mt-16 grid grid-cols-1 gap-12 md:grid-cols-12 md:gap-6">
              <p className="text-lg leading-relaxed text-ink-muted md:col-span-5 first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:text-[4.5rem] first-letter:leading-[0.8] first-letter:font-bold first-letter:text-bbq-display">
                {techbbq.overview}
              </p>

              {/* pull-statistic: the outcome, set as large as a headline */}
              <div className="md:col-span-3 md:col-start-7 md:pt-2">
                <p className="text-[clamp(4rem,9vw,6.5rem)] leading-none font-bold tracking-[-0.04em] text-ink-strong tabular-nums">
                  86<span className="text-bbq-display">.9</span>
                </p>
                <p className="mt-3 border-t border-line pt-3 text-sm leading-relaxed text-ink-subtle">
                  Average SUS score across four employees, against an industry
                  average of 68.
                </p>
              </div>

              <div className="md:col-span-3 md:col-start-10 md:mt-24">
                <Link href="/projects/5" className="group block">
                  <Screen
                    {...techbbqScreens.handbook}
                    sizes="(min-width: 768px) 260px, 100vw"
                    className="transition-transform duration-500 group-hover:-translate-y-1 motion-reduce:transition-none"
                  />
                  <p className="mt-3 text-xs text-ink-subtle">
                    <span className="font-semibold text-ink-strong">Fig. 2</span> Handbook: what do I need to know?
                  </p>
                  <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-ink-strong">
                    <span className="underline decoration-bbq-display decoration-2 underline-offset-[6px]">
                      Read the case study
                    </span>
                    <Arrow className="text-bbq-display transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none" />
                  </span>
                </Link>
              </div>
            </div>
          </article>

          {/* ───────────── 02 GreenMobility ───────────── */}
          <article className="relative mt-40 border-t border-ink-strong/80 pt-6 sm:mt-48">
            {/* right-aligned so the phones breaking up through the rule never cover it */}
            <p className="text-xs font-medium tracking-[0.12em] text-ink-subtle uppercase md:text-right">
              <span className="text-gm">02 — {greenmobility.category}</span>
              <span aria-hidden> · </span>
              {greenmobility.engagement} · {greenmobility.year}
            </p>

            <div className="mt-10 grid grid-cols-1 gap-14 md:grid-cols-12 md:gap-6">
              {/* phones break up through the top rule on desktop */}
              <Link
                href="/projects/4"
                className="group flex justify-center md:col-span-5 md:-mt-40 md:justify-start"
              >
                <figure className="relative z-0 mt-16 w-[44%] max-w-[210px]">
                  <Phone {...greenmobilityScreens.findCar} className="-rotate-3 transition-transform duration-500 group-hover:-rotate-5 motion-reduce:transition-none" />
                  <figcaption className="mt-5 text-xs text-ink-subtle">
                    <span className="font-semibold text-ink-strong">Fig. 3</span> Before trip
                  </figcaption>
                </figure>
                <figure className="relative z-10 -ml-[6%] w-[44%] max-w-[210px]">
                  <Phone {...greenmobilityScreens.inTrip} className="transition-transform duration-500 group-hover:-translate-y-2 motion-reduce:transition-none" />
                  <figcaption className="mt-5 text-right text-xs text-ink-subtle">
                    <span className="font-semibold text-ink-strong">Fig. 4</span> In trip
                  </figcaption>
                </figure>
              </Link>

              <div className="md:col-span-7 md:col-start-6 md:pl-6">
                <h2 className="text-2xl font-bold tracking-[-0.02em] text-gm-display">
                  <Link href="/projects/4" className="hover:underline decoration-2 underline-offset-[6px]">
                    {greenmobility.title}
                  </Link>
                </h2>
                {/* the tagline becomes the headline: the case's argument in four words */}
                <p className="mt-4 text-[clamp(2.75rem,7vw,5.5rem)] leading-[0.92] font-bold tracking-[-0.04em] text-ink-strong">
                  Same map.
                  <span className="block text-right text-gm-display md:pr-[4%]">
                    Different moment.
                  </span>
                </p>
                <blockquote className="mt-10 max-w-md border-l-2 border-gm-display pl-5 text-lg leading-relaxed text-ink-muted">
                  {greenmobility.question}
                </blockquote>
                <Link
                  href="/projects/4"
                  className="group mt-8 inline-flex items-center gap-2 text-sm font-semibold text-ink-strong"
                >
                  <span className="underline decoration-gm-display decoration-2 underline-offset-[6px]">
                    Read the case study
                  </span>
                  <Arrow className="text-gm-display transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none" />
                </Link>
              </div>
            </div>
          </article>

          {/* ───────────── all projects ───────────── */}
          <Link
            href="/projects"
            className="group mt-40 flex items-end justify-between gap-6 border-t border-ink-strong/80 pt-6 sm:mt-48"
          >
            <span>
              <span className="block text-xs font-medium tracking-[0.12em] text-ink-subtle uppercase">
                Continued
              </span>
              <span className="mt-3 block text-[clamp(2.5rem,8vw,6.5rem)] leading-[0.9] font-bold tracking-[-0.04em] text-brand">
                All projects
              </span>
            </span>
            <Arrow
              size={44}
              className="mb-2 shrink-0 text-brand transition-transform duration-300 group-hover:translate-x-2 motion-reduce:transition-none"
            />
          </Link>
        </div>
      </section>
    </main>
  );
}

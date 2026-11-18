import Image from "next/image";
import Link from "next/link";
import SiteHeader from "../components/SiteHeader";
import { Arrow } from "../components/ProjectMedia";
import SystemsMap from "./SystemsMap";
import Recommendation from "./Recommendation";

export const metadata = {
  title: "Approach — Mathilde Ekholm",
  description:
    "How Mathilde Ekholm works: connecting people, systems and technology, and turning research into something real.",
};

/*
 * The Approach page: how I think and work, not what I made. Same editorial
 * language as Overview and Projects (masthead, numbered index lines, near-black
 * type, turquoise as the personal accent), but four different compositions so
 * the sections never repeat a template:
 *   01 headline beside a real working photo
 *   02 a circular systems map with its readable key
 *   03 one quotation, set large, with nothing around it
 *   04 a smaller, personal coda in two staggered photographs
 */

/* number, short rule, label: the opener every section shares */
function IndexLine({ number, label }: { number: string; label: string }) {
  return (
    <p className="flex items-center gap-3 text-xs font-medium tracking-[0.14em] uppercase">
      <span className="text-brand tabular-nums">{number}</span>
      <span aria-hidden className="h-px w-[30px] shrink-0 bg-ink-strong/60" />
      <span className="text-ink-subtle">{label}</span>
    </p>
  );
}

function Caption({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <figcaption className="mt-2.5 text-[0.7rem] leading-snug text-ink-subtle">
      <span className="font-semibold text-ink-strong">{label}</span> {children}
    </figcaption>
  );
}

export default function Approach() {
  return (
    <main className="flex min-h-screen flex-col">
      <SiteHeader />

      <section className="flex-1 overflow-x-clip bg-surface pt-32 pb-28 sm:pt-40">
        <div className="mx-auto max-w-5xl px-5 sm:px-8">
          {/* masthead, matching Overview and Projects */}
          <div className="flex items-baseline justify-between border-b border-brand/40 pb-3">
            <p className="text-sm font-semibold tracking-[0.14em] text-brand uppercase">
              Approach
            </p>
            <span className="text-xs tracking-[0.14em] text-ink-subtle uppercase">
              How I work
            </span>
          </div>

          {/* ═══════ 01 · introduction ═══════ */}
          <div className="mt-12 grid grid-cols-1 gap-10 md:grid-cols-12 md:items-end md:gap-6">
            <div className="md:col-span-6">
              <IndexLine number="01" label="Connecting the dots" />
              <h1 className="mt-6 text-[clamp(2.25rem,4.6vw,3.5rem)] leading-[1.02] font-bold tracking-[-0.035em] text-ink-strong">
                I <span className="text-brand">connect the dots</span> between
                people, systems and technology.
              </h1>
              <p className="mt-6 max-w-md text-base leading-relaxed text-ink-muted">
                I design digital products by simplifying complex systems into
                clear, usable experiences. Curiosity is where it starts: before
                designing anything, I want to understand how things actually
                work, and for whom.
              </p>
            </div>

            {/* the working photo, nudged past the column on the right */}
            <figure className="md:col-span-6 md:mr-[-4%]">
              <div className="relative aspect-[4/3] overflow-hidden rounded-xl">
                <Image
                  src="/images/approach/techbbq-ia-presentation.jpg"
                  alt="Mathilde presenting the proposed information architecture, four main areas, to the team at TechBBQ"
                  fill
                  priority
                  sizes="(min-width: 1024px) 520px, 100vw"
                  className="object-cover object-[60%_center]"
                />
              </div>
              <Caption label="TechBBQ">Presenting the proposed information architecture</Caption>
            </figure>
          </div>

          {/* ═══════ 02 · approach ═══════ */}
          <div className="mt-28 sm:mt-32">
            <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
              <div className="md:col-span-5">
                <IndexLine number="02" label="My approach" />
                <h2 className="mt-5 text-[clamp(1.75rem,3.2vw,2.5rem)] leading-[1.05] font-bold tracking-[-0.03em] text-ink-strong">
                  Seeing the bigger picture
                </h2>
              </div>
              <div className="space-y-4 text-base leading-relaxed text-ink-muted md:col-span-6 md:col-start-7 md:pt-9">
                <p>
                  My work is rooted in the relationships between people,
                  technologies, processes and the organisations around them.
                  Research sets the direction, and testing keeps it honest.
                </p>
                <p>
                  In practice it is rarely linear: I move between understanding
                  users, framing the problem and testing ideas, letting each round
                  of feedback reshape the direction.
                </p>
              </div>
            </div>

            <div className="mt-10">
              <SystemsMap />
            </div>
          </div>

          {/* ═══════ 03 · collaboration ═══════ */}
          <div className="mt-28 grid grid-cols-1 gap-8 sm:mt-32 md:grid-cols-12 md:gap-6">
            <div className="md:col-span-4">
              <IndexLine number="03" label="Collaboration" />
              <h2 className="mt-5 text-[clamp(1.75rem,3.2vw,2.5rem)] leading-[1.05] font-bold tracking-[-0.03em] text-ink-strong">
                From research to something real
              </h2>
              <p className="mt-4 max-w-xs text-sm leading-relaxed text-ink-subtle">
                I listen, involve the people around the problem, and turn what
                I learn into something a team can build on.
              </p>
            </div>

            {/* the quotation carries the section on its own: no card, no photo */}
            <figure className="relative md:col-span-8 md:pt-10">
              <span
                aria-hidden
                className="absolute -top-2 -left-1 text-[5.5rem] leading-none font-bold text-brand/25 select-none md:top-2"
              >
                &ldquo;
              </span>
              <blockquote className="relative pt-10 text-[clamp(1.25rem,2.1vw,1.6rem)] leading-[1.4] font-medium tracking-[-0.01em] text-ink-strong md:pt-8">
                <p>
                  She took the project from research to a tested prototype,
                  working independently and in a structured, research-driven
                  way. She brought clarity and a strong user-focused perspective
                  to the process, leaving the team with a solid prototype, a
                  clear MVP and a roadmap for the next steps.
                </p>
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-3 text-sm">
                <span aria-hidden className="h-px w-[30px] bg-brand" />
                <span>
                  <span className="font-semibold text-ink-strong">Rune L. Søndergaard</span>
                  <span className="block text-ink-subtle">
                    Senior Marketing Manager &amp; Content Strategist, TechBBQ
                  </span>
                </span>
              </figcaption>
            </figure>

            {/* a second voice, quieter and offset right, so the two quotes read
                as a pair rather than a stack of testimonial cards */}
            <div className="md:col-span-7 md:col-start-6 md:mt-6">
              <Recommendation />
            </div>
          </div>

          {/* ═══════ 04 · beyond the screen ═══════ */}
          <div className="mt-28 grid grid-cols-1 gap-10 sm:mt-32 md:grid-cols-12 md:gap-6">
            <div className="md:col-span-4 md:self-center">
              <IndexLine number="04" label="Beyond the screen" />
              <h2 className="mt-5 text-[clamp(1.5rem,2.6vw,2rem)] leading-[1.1] font-bold tracking-[-0.025em] text-ink-strong">
                Creativity doesn&apos;t stop at the screen.
              </h2>
              <p className="mt-4 text-[0.95rem] leading-relaxed text-ink-muted">
                Outside of digital design, I spend time painting. It&apos;s a
                different medium, but one that draws on the same curiosity,
                patience and attention to detail. I enjoy exploring how small
                decisions about colour, composition and perspective can change
                the way something is experienced.
              </p>
            </div>

            {/* two moments of one painting, staggered: the process sits higher
                and smaller, the result lower and larger */}
            <div className="flex items-start gap-4 md:col-span-7 md:col-start-6 sm:gap-6">
              <figure className="w-[42%]">
                <div className="relative aspect-[3/4] overflow-hidden rounded-xl">
                  <Image
                    src="/images/approach/painting-in-progress.jpg"
                    alt="Painting a portrait in oil at an easel, with only the eyes painted so far"
                    fill
                    sizes="(min-width: 1024px) 240px, 42vw"
                    className="object-cover"
                  />
                </div>
                <Caption label="In progress">The eyes first</Caption>
              </figure>
              <figure className="mt-16 w-[52%] sm:mt-24">
                <div className="relative aspect-[3/4] overflow-hidden rounded-xl">
                  <Image
                    src="/images/approach/painting-finished.jpg"
                    alt="Mathilde holding the finished oil portrait outside on the street"
                    fill
                    sizes="(min-width: 1024px) 300px, 52vw"
                    className="object-cover"
                  />
                </div>
                <Caption label="Finished">Oil on canvas</Caption>
              </figure>
            </div>
          </div>

          {/* a quiet hand-off back to the work */}
          <Link
            href="/projects"
            className="group mt-24 flex items-baseline justify-between gap-6 border-t border-line pt-6 sm:mt-28"
          >
            <span className="text-sm text-ink-subtle">
              See how this plays out in practice
            </span>
            <span className="inline-flex items-center gap-2 text-sm font-semibold text-ink-strong">
              <span className="underline decoration-brand decoration-2 underline-offset-[6px]">
                View projects
              </span>
              <Arrow className="text-brand transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none" />
            </span>
          </Link>
        </div>
      </section>
    </main>
  );
}

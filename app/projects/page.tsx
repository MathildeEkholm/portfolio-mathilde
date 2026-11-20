import Image from "next/image";
import Link from "next/link";
import SiteHeader from "../components/SiteHeader";
import { Arrow, Phone, Screen, greenmobilityScreens, techbbqScreens } from "../components/ProjectMedia";
import { projects } from "./data";

export const metadata = {
  title: "Projects — Mathilde Ekholm",
  description:
    "UX research and product design case studies by Mathilde Ekholm: internal tools, mobile, AI-assisted sensemaking and co-design.",
};

/*
 * The project index, set like a small exhibition rather than a grid of equal
 * cards. Four entries in an asymmetric 2×2 that alternates like a chessboard
 * (wide|narrow, then narrow|wide), with each row's second entry dropped a
 * little lower.
 *
 * Each entry leads with the material that best shows how the project was made,
 * and each combines its images in its own way:
 *   TechBBQ        layering      research photo, the interface tucked over it
 *   GreenMobility  annotation    one screen beside the insight it answers
 *   LOOM           extension     the network's rings continue past the frame
 *   Strava         juxtaposition the workshop and the concept it produced
 *
 * Every caption, quote and statement is taken from the case studies or the
 * project data; nothing here is new research content.
 */

type Entry = {
  id: number;
  number: string;
  annotation: string;
  /* project colour for the index number; neutral where the imagery carries it */
  accent: string;
  title: string;
  disciplines: string;
  year: string;
  description: string;
  /* grid placement on desktop, as full class strings for Tailwind */
  place: string;
  visual: React.ReactNode;
};

const techbbq = projects["5"];
const greenmobility = projects["4"];
const loom = projects["3"];
const strava = projects["1"];

/* small figure caption used inside the visuals */
function Fig({ n, children }: { n: string; children: React.ReactNode }) {
  return (
    <span className="text-[0.7rem] leading-tight text-ink-subtle">
      <span className="font-semibold text-ink-strong">{n}</span> {children}
    </span>
  );
}

const entries: Entry[] = [
  {
    id: techbbq.id,
    number: "01",
    annotation: "Observe",
    accent: "text-bbq",
    title: techbbq.title,
    disciplines: "Interviews · Information architecture · Usability testing",
    year: techbbq.year,
    description:
      "Understanding how people find tools and knowledge, then using interviews, information architecture and usability testing to shape a more intuitive internal experience.",
    place: "md:col-span-6",
    visual: (
      // layering: the outcome leads, the research that shaped it is pinned over
      // its corner. Roughly 64% interface, 36% research by area.
      <div className="relative">
        <div className="ml-auto w-[78%] md:mr-[-4%]">
          <Screen {...techbbqScreens.home} sizes="(min-width: 1024px) 380px, 78vw" />
        </div>
        <figure className="relative z-10 -mt-[20%] w-[52%]">
          {/* cropped into the card cluster: handwritten cards under sticky-note
              categories, without the desk, laptop and feet around them */}
          <div className="relative aspect-[5/4] overflow-hidden rounded-lg bg-white shadow-[0_2px_4px_rgba(0,0,0,0.06),0_18px_36px_-16px_rgba(0,0,0,0.35)] ring-4 ring-surface">
            <Image
              src="/images/techbbq/card-sort-1.jpg"
              alt="Open card sort: handwritten cards for tools and resources grouped under sticky-note categories"
              fill
              /* fetched at roughly twice its box, since the crop zooms in 2.1× */
              sizes="(min-width: 1024px) 560px, 100vw"
              /* origin chosen so the visible window (about 48% of the photo)
                 centres on the middle card cluster and the "Tools" note,
                 keeping out the desk hole above and the shoes below */
              className="origin-[61%_63%] scale-[2.1] object-cover"
            />
          </div>
          <figcaption className="mt-2 text-[0.7rem] leading-tight text-ink-subtle">
            <span className="font-semibold text-ink-strong">Research</span> Open card sort
          </figcaption>
        </figure>
      </div>
    ),
  },
  {
    id: greenmobility.id,
    number: "02",
    annotation: "Question",
    accent: "text-gm",
    title: greenmobility.title,
    disciplines: "User testing · UX analysis · Interaction design",
    year: greenmobility.year,
    /* matches the homepage; the insight → decision pair below shows the testing */
    description:
      "A research-informed redesign exploring how users' needs change throughout a car-sharing journey.",
    place: "md:col-span-5 md:col-start-8 md:mt-14",
    visual: (
      // annotation: the screen, beside the insight it answers and the decision
      <div className="flex items-center gap-5">
        <Phone {...greenmobilityScreens.compare} sizes="150px" className="w-[40%] max-w-[150px] shrink-0" />
        <ol className="relative flex-1">
          {/* the thread from insight to decision */}
          <span aria-hidden className="absolute top-2 bottom-8 left-[4px] w-px bg-line" />
          <li className="relative pl-5">
            <span aria-hidden className="absolute top-1 left-0 h-[9px] w-[9px] rounded-full bg-gm-display/35 ring-4 ring-surface" />
            <p className="text-[0.65rem] font-semibold tracking-[0.14em] text-ink-subtle uppercase">
              Insight
            </p>
            <p className="mt-1.5 text-sm leading-snug font-medium text-ink-strong">
              &ldquo;I&apos;d expect to see how many km their battery can cover.&rdquo;
            </p>
            <p className="mt-1 text-[0.7rem] text-ink-subtle">Test participant</p>
          </li>
          <li className="relative mt-6 pl-5">
            <span aria-hidden className="absolute top-1 left-0 h-[9px] w-[9px] rounded-full bg-gm-display ring-4 ring-surface" />
            <p className="text-[0.65rem] font-semibold tracking-[0.14em] text-gm uppercase">
              Decision
            </p>
            <p className="mt-1.5 text-sm leading-snug text-ink-muted">
              {greenmobility.results[1]}.
            </p>
          </li>
        </ol>
      </div>
    ),
  },
  {
    id: loom.id,
    number: "03",
    annotation: "Connect",
    accent: "text-brand",
    title: "LOOM",
    disciplines: "Sensemaking · Systems thinking · Interaction design",
    year: loom.year,
    /* a conceptual exploration, not a launched product */
    description:
      "An exploratory AI-powered workspace investigating how organisations can make sense of fragmented information, perspectives and relationships.",
    place: "md:col-span-5",
    visual: (
      // extension: the network's rings carry on past the frame, and one of
      // its own details (a perspective with no viewpoints) is pulled forward
      <div className="relative pb-[16%]">
        {/* The rings are clipped to the margin left of the image and the
            space below it, so they never run behind the index line or the
            text. Centred near the network's own hub. */}
        <div
          aria-hidden
          className="pointer-events-none absolute top-0 bottom-0 left-[-14%] right-[30%] overflow-hidden"
        >
          {/* concentric with the network's hub (about 45% across, 52% down the
              image), so the image's own rings appear to carry on outside it */}
          <span className="absolute top-[41%] left-[70%] aspect-square w-[130%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-brand/45" />
          <span className="absolute top-[41%] left-[70%] aspect-square w-[151%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-line" />
        </div>
        <Image
          src="/images/loom/knowledge-network-16x10.png"
          alt="LOOM knowledge network: signals arranged by perspective, with evidence and missing viewpoints marked"
          width={1559}
          height={974}
          sizes="(min-width: 1024px) 400px, 100vw"
          className="relative h-auto w-full rounded-xl bg-white shadow-[0_2px_4px_rgba(0,0,0,0.05),0_20px_40px_-24px_rgba(0,0,0,0.3)] ring-1 ring-line"
        />
        <figure className="absolute right-0 bottom-0 w-[56%] md:right-[-10%]">
          <Image
            src="/images/loom/loom-missing-perspectives.png"
            alt="Detail of the network: the Customer perspective, marked as having no viewpoints represented"
            width={880}
            height={440}
            sizes="240px"
            className="h-auto w-full rounded-lg shadow-[0_2px_4px_rgba(0,0,0,0.06),0_16px_32px_-16px_rgba(0,0,0,0.35)] ring-1 ring-black/10"
          />
          <figcaption className="mt-2 text-right">
            <Fig n="Detail">Missing perspectives</Fig>
          </figcaption>
        </figure>
      </div>
    ),
  },
  {
    id: strava.id,
    number: "04",
    annotation: "Create",
    accent: "text-ink-strong",
    title: "Strava",
    disciplines: "Co-design · Participatory methods · UX design",
    year: strava.year,
    description:
      "A co-designed training experience developed through collaborative exploration of user needs, priorities and possible interactions.",
    place: "md:col-span-6 md:col-start-7 md:mt-10",
    visual: (
      // juxtaposition: the workshop wall and the concept it produced
      <div className="flex items-start gap-3">
        <figure className="w-[62%]">
          <Image
            src="/images/strava/codesign-workshop.png"
            alt="Co-design workshop materials: paper interface pieces arranged on a wall"
            width={1810}
            height={1320}
            sizes="(min-width: 1024px) 300px, 62vw"
            className="h-auto w-full rounded-xl"
          />
          <figcaption className="mt-2">
            <Fig n="Workshop">Paper pieces, arranged together</Fig>
          </figcaption>
        </figure>
        {/* dropped lower, so the concept reads as what came out of the workshop */}
        <figure className="mt-12 w-[38%]">
          {/* the asset has wide white margins; the scale trims only that */}
          <div className="aspect-square overflow-hidden rounded-xl bg-white ring-1 ring-line">
            <Image
              src="/images/strava/personalized-concept.png"
              alt="Personalised redesign concept developed with a research participant"
              width={1200}
              height={1200}
              sizes="180px"
              className="h-full w-full scale-[1.3] object-cover"
            />
          </div>
          <figcaption className="mt-2">
            <Fig n="Concept">Shaped with a participant</Fig>
          </figcaption>
        </figure>
      </div>
    ),
  },
];

function ProjectEntry({ entry }: { entry: Entry }) {
  return (
    <li className={entry.place}>
      <Link
        href={`/projects/${entry.id}`}
        className="group block rounded-sm focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-brand"
      >
        {/* index line: number, short rule, annotation */}
        <p className="flex items-center gap-3 text-xs font-medium tracking-[0.14em] uppercase">
          <span className={`tabular-nums ${entry.accent}`}>{entry.number}</span>
          <span aria-hidden className="h-px w-[30px] shrink-0 bg-ink-strong/60" />
          <span className="text-ink-subtle">{entry.annotation}</span>
          <span className="ml-auto text-ink-subtle tabular-nums">{entry.year}</span>
        </p>

        <div className="mt-5">{entry.visual}</div>

        <div className="mt-6">
          <h2 className="flex items-baseline gap-2 text-2xl font-bold tracking-[-0.02em] text-ink-strong sm:text-[1.75rem]">
            {entry.title}
            {/* the discreet "this opens" cue */}
            <Arrow
              size={16}
              className="shrink-0 translate-y-[1px] text-ink-subtle transition-transform duration-300 group-hover:translate-x-1 group-hover:text-ink-strong group-focus-visible:translate-x-1 motion-reduce:transition-none"
            />
          </h2>
          <p className="mt-1.5 text-xs font-medium tracking-[0.06em] text-ink-subtle uppercase">
            {entry.disciplines}
          </p>
          <p className="mt-3 max-w-md text-[0.95rem] leading-relaxed text-ink-muted">
            {entry.description}
          </p>
        </div>
      </Link>
    </li>
  );
}

export default function Projects() {
  return (
    <main className="flex min-h-screen flex-col">
      <SiteHeader />

      <section className="flex-1 overflow-x-clip bg-surface pt-32 pb-28 sm:pt-40">
        <div className="mx-auto max-w-5xl px-5 sm:px-8">
          {/* masthead, matching the homepage's Selected Work */}
          <div className="flex items-baseline justify-between border-b border-brand/40 pb-3">
            <p className="text-sm font-semibold tracking-[0.14em] text-brand uppercase">
              Index
            </p>
            <span className="text-xs tracking-[0.14em] text-ink-subtle uppercase">
              Four cases, 2024–2026
            </span>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-12">
            <h1 className="text-[clamp(2.25rem,4.5vw,3.25rem)] leading-[1] font-bold tracking-[-0.035em] text-ink-strong md:col-span-5">
              Projects
            </h1>
            <p className="max-w-xl text-base leading-relaxed text-ink-muted md:col-span-6 md:col-start-7 md:self-end">
              A collection of work exploring how research, experimentation and
              design turn complex challenges into meaningful experiences.
            </p>
          </div>

          {/* the exhibition: an asymmetric 2×2 that alternates row to row */}
          <ul className="mt-14 grid grid-cols-1 gap-x-6 gap-y-16 sm:mt-16 md:grid-cols-12 md:gap-y-12">
            {entries.map((entry) => (
              <ProjectEntry key={entry.id} entry={entry} />
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}

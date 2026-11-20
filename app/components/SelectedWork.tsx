import Image from "next/image";
import Link from "next/link";
import { projects } from "../projects/data";
import { Parallax, Reveal } from "./Motion";
import { Arrow, Phone, Screen, greenmobilityScreens, techbbqScreens } from "./ProjectMedia";

const techbbq = projects["5"];
/* a focused, project-based engagement; deliberately not an employment title */
const TECHBBQ_ROLE = `UX Design & Research · TechBBQ · ${techbbq.year}`;
const greenmobility = projects["4"];
const strava = projects["1"];
const loom = projects["3"];

/*
 * Selected Work, "Creative but Controlled".
 *
 * One visual language, applied to two projects with different rhythms:
 *  - an index line (number, short rule, label) opens each case
 *  - one typographic moment per case, black with a single accent
 *  - real screens composed in depth rather than set in cards
 *  - small "Fig." captions and figures set like an index
 *  - colour: black, white and neutrals carry the structure, each project
 *    brings only its own accent, turquoise opens and closes the section
 * Motion is limited to reveals on first view, gentle depth on scroll and
 * hover responses. Nothing loops, nothing hides content.
 *
 * Only TechBBQ and GreenMobility appear here; everything else lives on
 * /projects, reached through the turquoise band at the end.
 */

/* the shared opener: number, short rule, label */
function IndexLine({
  number,
  label,
  meta,
  tone,
}: {
  number: string;
  label: string;
  meta: string;
  tone: "bbq" | "gm";
}) {
  const accent = tone === "bbq" ? "text-bbq" : "text-gm";
  return (
    <div className="flex items-center gap-3 text-xs font-medium tracking-[0.14em] uppercase">
      <span className={`tabular-nums ${accent}`}>{number}</span>
      {/* a short editorial rule, not a divider */}
      <span aria-hidden className="h-px w-[30px] shrink-0 bg-ink-strong/60" />
      <span className={accent}>{label}</span>
      <span className="ml-auto hidden text-ink-subtle sm:inline">{meta}</span>
    </div>
  );
}

/* one case study link for both projects; only the accent changes */
const CASE_LINK_ACCENT = {
  bbq: {
    underline: "decoration-bbq-display",
    arrow: "text-bbq-display",
    focus: "focus-visible:outline-bbq-display",
  },
  gm: {
    underline: "decoration-gm-display",
    arrow: "text-gm-display",
    focus: "focus-visible:outline-gm-display",
  },
} as const;

function CaseLink({
  href,
  project,
  tone,
  className = "",
}: {
  href: string;
  /* completes the accessible name, so the two links are distinguishable */
  project: string;
  tone: keyof typeof CASE_LINK_ACCENT;
  className?: string;
}) {
  const accent = CASE_LINK_ACCENT[tone];
  return (
    <Link
      href={href}
      className={`group inline-flex min-h-11 items-center gap-2 rounded-sm text-sm font-semibold text-ink-strong focus-visible:outline-2 focus-visible:outline-offset-4 ${accent.focus} ${className}`}
    >
      <span className={`underline decoration-2 underline-offset-[6px] ${accent.underline}`}>
        Read the case study<span className="sr-only">: {project}</span>
      </span>
      <Arrow
        className={`transition-transform duration-300 group-hover:translate-x-1 group-focus-visible:translate-x-1 motion-reduce:transition-none ${accent.arrow}`}
      />
    </Link>
  );
}

/* TechBBQ's screens, positioned as % of the stage, back to front */
const stage = [
  {
    ...techbbqScreens.handbook,
    pos: "left-[54%] top-0 w-[44%]",
    speed: -0.05,
    hover: "group-hover:-translate-y-2 group-hover:translate-x-3",
    shade: "brightness-[0.97]",
  },
  {
    ...techbbqScreens.home,
    pos: "left-0 top-[13%] w-[66%]",
    speed: 0,
    hover: "group-hover:-translate-y-1",
    shade: "",
  },
  {
    /* teal, to balance the warm Home screen and the blue Handbook */
    ...techbbqScreens.onboarding,
    pos: "left-[50%] top-[55%] w-[42%]",
    speed: 0.06,
    hover: "group-hover:translate-x-3 group-hover:translate-y-2",
    shade: "",
  },
];

const figures = [
  { value: "3", label: "Information architectures tested" },
  { value: "4", label: "Rounds of usability testing" },
  { value: "12", label: "Iterations, each traced to a finding" },
  { value: "86.9", label: "Average SUS score, against an industry average of 68", accent: true },
];

/* GreenMobility's journey: each moment a little later, higher and larger */
const journey = [
  { ...greenmobilityScreens.findCar, label: "Before trip", fig: "Fig. 4", size: "w-[30%] max-w-[136px]", offset: "mt-16 sm:mt-20", overlap: "" },
  { ...greenmobilityScreens.compare, label: "Choosing a car", fig: "Fig. 5", size: "w-[32%] max-w-[150px]", offset: "mt-8 sm:mt-10", overlap: "-ml-[3%]" },
  { ...greenmobilityScreens.inTrip, label: "In trip", fig: "Fig. 6", size: "w-[36%] max-w-[170px]", offset: "mt-0", overlap: "-ml-[3%]" },
];

export default function SelectedWork({
  className = "pt-10 sm:pt-14",
}: {
  /* top spacing, which depends on what sits above the section */
  className?: string;
}) {
  return (
    /* clip, not hidden: the stage breaks the grid but must never widen the page */
    <section
      id="projects"
      className={`scroll-mt-20 overflow-x-clip bg-surface sm:scroll-mt-24 ${className}`}
    >
      {/* max-w-5xl, the same column as the hero and the nav */}
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        {/* section masthead, in the personal brand colour */}
        <Reveal>
          <div className="flex items-baseline justify-between border-b border-brand/40 pb-3">
            <h2 className="text-sm font-semibold tracking-[0.14em] text-brand uppercase">
              Selected work
            </h2>
            <span className="text-xs tracking-[0.14em] text-ink-subtle uppercase">
              Two cases, 2026
            </span>
          </div>
        </Reveal>

        {/* ═════════════ 01 · TechBBQ ═════════════ */}
        <article className="mt-12 sm:mt-14">
          <Reveal>
            <IndexLine number="01" label="Featured case" meta={TECHBBQ_ROLE} tone="bbq" />
          </Reveal>

          {/* title and context beside the visual, so all three share one viewport */}
          <div className="mt-8 grid grid-cols-1 gap-10 md:grid-cols-12 md:items-center md:gap-6">
            <Reveal className="md:col-span-5 md:pr-4" delay={80}>
              <h3 className="text-[clamp(2.75rem,6.2vw,5.25rem)] leading-[0.88] tracking-[-0.045em]">
                <Link href="/projects/5" className="group/title block">
                  <span className="block font-bold text-ink-strong">TechBBQ</span>
                  {/* same size, lighter weight: the product sits inside the brand */}
                  <span className="block font-light text-bbq-display transition-[letter-spacing] duration-500 group-hover/title:tracking-[-0.03em] motion-reduce:transition-none">
                    Tool Hub
                  </span>
                </Link>
              </h3>
              <p className="mt-6 text-xl leading-snug font-semibold tracking-[-0.015em] text-ink-strong">
                {techbbq.tagline}
              </p>
              <p className="mt-2 text-[0.95rem] leading-relaxed text-ink-subtle">
                Researching how employees, volunteers and interns navigate
                tools and knowledge — then translating their needs into a
                shared digital workspace, shaped through iterative usability
                testing.
              </p>
              {/* the index line drops its role text on phones, so it is restated here */}
              <p className="mt-4 text-xs tracking-[0.12em] text-ink-subtle uppercase sm:hidden">
                {TECHBBQ_ROLE}
              </p>
            </Reveal>

            {/* layered stage: breaks out of the grid to the right on desktop */}
            <Reveal className="md:col-span-7" delay={140}>
              <Link
                href="/projects/5"
                aria-label={`${techbbq.title} case study`}
                className="group relative block md:mr-[-3vw] lg:mr-[-5vw] xl:mr-[-5rem]"
              >
                <div className="relative aspect-[16/10.5]">
                  {stage.map((layer, i) => (
                    <Parallax key={layer.src} speed={layer.speed} className={`absolute ${layer.pos}`}>
                      <div
                        className={`transition-transform duration-700 ease-[cubic-bezier(0.2,0.7,0.2,1)] motion-reduce:transition-none ${layer.hover}`}
                        style={{ zIndex: i }}
                      >
                        <Screen
                          src={layer.src}
                          alt={layer.alt}
                          sizes={i === 1 ? "(min-width: 1024px) 520px, 70vw" : "(min-width: 1024px) 340px, 48vw"}
                          className={layer.shade}
                        />
                      </div>
                    </Parallax>
                  ))}
                </div>
              </Link>
              <p className="mt-4 text-xs leading-relaxed text-ink-subtle">
                <span className="font-semibold text-ink-strong">Fig. 1–3</span>{" "}
                Home, Handbook and Onboarding &amp; Transitions: three of four
                sections, each answering one question staff actually ask.
              </p>
            </Reveal>
          </div>

          {/* outcomes: research as an index of figures; SUS is one proof among four */}
          <div className="mt-10 grid grid-cols-2 border-t border-ink-strong/80 md:grid-cols-12">
            {figures.map((figure, i) => (
              <Reveal
                key={figure.label}
                delay={i * 90}
                className={`border-line py-4 pr-3 md:col-span-2 ${
                  i % 2 === 1 ? "border-l pl-4 md:pl-5" : "md:border-l md:pl-5"
                } ${i === 0 ? "md:border-l-0 md:pl-0" : ""} ${i >= 2 ? "border-t md:border-t-0" : ""}`}
              >
                <p
                  className={`text-3xl font-bold tracking-[-0.03em] tabular-nums sm:text-4xl ${
                    figure.accent ? "text-bbq-display" : "text-ink-strong"
                  }`}
                >
                  {figure.value}
                </p>
                <p className="mt-1.5 text-xs leading-snug text-ink-subtle sm:text-[0.8rem]">
                  {figure.label}
                </p>
              </Reveal>
            ))}

            <Reveal
              delay={360}
              className="col-span-2 flex items-center border-t border-line pt-6 md:col-span-3 md:col-start-10 md:justify-end md:border-t-0 md:pt-0"
            >
              <CaseLink href="/projects/5" project={techbbq.title} tone="bbq" />
            </Reveal>
          </div>
        </article>

        {/* ═════════════ 02 · GreenMobility ═════════════ */}
        <article className="mt-24 sm:mt-32">
          <Reveal>
            <IndexLine
              number="02"
              label={greenmobility.category}
              meta={`${greenmobility.engagement} · ${greenmobility.year}`}
              tone="gm"
            />
          </Reveal>

          {/* mirrored against TechBBQ: visual left, words right */}
          <div className="mt-8 grid grid-cols-1 gap-10 md:grid-cols-12 md:items-center md:gap-6">
            {/* the journey: three moments climbing left to right */}
            <Reveal className="order-2 md:order-1 md:col-span-7" delay={120}>
              <Link
                href="/projects/4"
                aria-label={`${greenmobility.title} case study`}
                className="group relative mx-auto block max-w-[480px]"
              >
                <div className="flex items-start">
                  {journey.map((moment, i) => (
                    <figure
                      key={moment.src}
                      className={`relative ${moment.size} ${moment.offset} ${moment.overlap}`}
                      style={{ zIndex: i }}
                    >
                      <Parallax speed={0.03 * i - 0.02}>
                        <div
                          className="transition-transform duration-500 ease-out group-hover:-translate-y-2 motion-reduce:transition-none"
                          style={{ transitionDelay: `${i * 70}ms` }}
                        >
                          <Phone src={moment.src} alt={moment.alt} sizes="170px" />
                        </div>
                      </Parallax>
                    </figure>
                  ))}
                </div>

                {/* a fine timeline under the phones names each moment */}
                <div className="relative mt-6">
                  <span aria-hidden className="absolute inset-x-0 top-[5px] h-px bg-line" />
                  {/* same widths and overlaps as the phones, so each dot sits under its phone */}
                  <ol className="relative flex">
                    {journey.map((moment, i) => (
                      <li key={moment.label} className={`pr-2 ${moment.size} ${moment.overlap}`}>
                        <span
                          aria-hidden
                          className={`block h-[11px] w-[11px] rounded-full ring-4 ring-surface ${
                            i === journey.length - 1 ? "bg-gm-display" : "bg-gm-display/35"
                          }`}
                        />
                        <span className="mt-3 block text-[0.7rem] leading-tight text-ink-subtle">
                          <span className="font-semibold text-ink-strong">{moment.fig}</span>{" "}
                          {moment.label}
                        </span>
                      </li>
                    ))}
                  </ol>
                </div>
              </Link>
            </Reveal>

            <Reveal className="order-1 md:order-2 md:col-span-5 md:pl-4" delay={80}>
              {/* the tagline is the headline: the case's argument in four words */}
              <p className="text-[clamp(2.25rem,5vw,4.25rem)] leading-[0.92] font-bold tracking-[-0.045em] text-ink-strong">
                Same map.
                <span className="block pl-[12%] text-gm-display">Different moment.</span>
              </p>
              <h3 className="mt-6 text-xl font-bold tracking-[-0.015em] text-gm-display">
                <Link href="/projects/4" className="decoration-2 underline-offset-[6px] hover:underline">
                  {greenmobility.title}
                </Link>
              </h3>
              <p className="mt-2 text-[0.95rem] leading-relaxed text-ink-muted">
                A research-informed redesign exploring how users&apos; needs
                change throughout a car-sharing journey. Usability testing
                helped identify what information matters before and during a
                trip.
              </p>
              <CaseLink href="/projects/4" project={greenmobility.title} tone="gm" className="mt-3" />
            </Reveal>
          </div>
        </article>
      </div>

      {/* ═════════════ bridge to the archive ═════════════ */}
      <Reveal className="mt-24 sm:mt-32">
        <Link href="/projects" className="group block bg-brand text-surface">
          <div className="mx-auto grid max-w-5xl grid-cols-1 items-center gap-8 px-5 py-10 sm:px-8 sm:py-12 md:grid-cols-12 md:gap-6">
            <div className="md:col-span-7">
              <p className="text-xs font-semibold tracking-[0.14em] uppercase opacity-80">
                More work
              </p>
              {/* the arrow runs on after the last word, wherever the line breaks */}
              <p className="mt-3 text-[clamp(2rem,4.4vw,3.5rem)] leading-[0.95] font-bold tracking-[-0.04em]">
                Explore all{" "}
                <span className="whitespace-nowrap">
                  projects
                  <Arrow
                    size={40}
                    className="ml-4 inline-block h-[0.5em] w-[0.5em] align-[0.1em] transition-transform duration-300 group-hover:translate-x-2 motion-reduce:transition-none"
                  />
                </span>
              </p>
              <p className="mt-3 max-w-md text-[0.95rem] leading-relaxed opacity-85">
                Academic research, an AI concept for organisational
                sensemaking, and a co-designed training experience.
              </p>
            </div>

            {/* the archive's own covers, fanned; they open up on hover */}
            <div aria-hidden className="relative mx-auto h-36 w-full max-w-xs md:col-span-5 md:h-40">
              <div className="absolute top-7 left-[2%] w-[70%] -rotate-[5deg] transition-transform duration-500 ease-out group-hover:-translate-x-3 group-hover:-rotate-[7deg] motion-reduce:transition-none">
                <div className="overflow-hidden rounded-md shadow-[0_12px_28px_-14px_rgba(0,0,0,0.4)] ring-1 ring-black/10">
                  <Image src={loom.cover} alt="" width={1559} height={974} sizes="260px" className="h-auto w-full bg-white" />
                </div>
              </div>
              {/* The Strava cover is the bare screen (transparent rounded
                  corners, island drawn in), so this frame is a hairline
                  bezel scaled to an ~80px phone, not the 7px frame the
                  full-size phones use. */}
              <div className="absolute top-1 right-[6%] w-[25%] rotate-[4deg] transition-transform duration-500 ease-out group-hover:translate-x-2 group-hover:rotate-[6deg] motion-reduce:transition-none">
                <div className="rounded-[14px] bg-[#1c1c1e] p-[2.5px] shadow-[0_10px_22px_-12px_rgba(0,0,0,0.4)] ring-1 ring-black/15">
                  <div className="relative aspect-[804/1748] overflow-hidden rounded-[11.5px]">
                    <Image src={strava.cover} alt="" fill sizes="96px" className="object-cover object-top" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Link>
      </Reveal>
    </section>
  );
}

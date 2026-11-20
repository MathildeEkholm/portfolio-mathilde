import Link from "next/link";
import SiteHeader from "../components/SiteHeader";
import { Arrow } from "../components/ProjectMedia";
import { channels } from "../contact-info";
import ContactChannels from "./ContactChannels";

export const metadata = {
  title: "Contact — Mathilde Ekholm",
  description:
    "Get in touch with Mathilde Ekholm, UX researcher and product designer in Copenhagen, and see her experience, education and resume.",
};

/*
 * The Contact page: the portfolio's conclusion. It replaces the old Contact
 * and Resume overlays with one page in the Curated language (masthead,
 * numbered index lines, near-black type, turquoise as the personal accent).
 *
 * Source of truth for everything below 01 is the resume PDF it offers for
 * download (public/documents/mathilde-ekholm-resume-standard.pdf). Copy is
 * condensed from it, not invented.
 */

const RESUME = {
  href: "/documents/mathilde-ekholm-resume-standard.pdf",
  meta: "PDF · 280 KB",
};
const email = channels.find((c) => c.label === "Email")!;

function IndexLine({ number, label }: { number: string; label: string }) {
  return (
    <p className="flex items-center gap-3 text-xs font-medium tracking-[0.14em] uppercase">
      <span className="text-brand tabular-nums">{number}</span>
      <span aria-hidden className="h-px w-[30px] shrink-0 bg-ink-strong/60" />
      <span className="text-ink-subtle">{label}</span>
    </p>
  );
}

function DownloadIcon({ className = "" }: { className?: string }) {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
      <path d="M8 2.5v8M4.5 7 8 10.5 11.5 7M3 13.5h10" />
    </svg>
  );
}

/* earlier roles: what each was, then what I did, in two short lines each */
const earlier = [
  {
    org: "Ernst & Young (EY)",
    role: "Digital Consultant (master's thesis)",
    when: "Jan – Jun 2026",
    /* master's thesis research in collaboration with EY, not a consulting post */
    points: [
      "Investigated how digital performance evaluation systems shape what becomes visible and recognised as valuable work.",
      "Conducted qualitative interviews, thematic analysis and exploratory design research to identify tensions between human experiences, organisational practices and digital representations.",
    ],
  },
  {
    org: "EMBACO Global",
    role: "Marketing & SoMe Assistant",
    when: "2024 – 2026",
    points: [
      "Created visual and digital content for web and social media across two business units.",
      "Kept the visual identity consistent across channels and wrote B2B LinkedIn posts in Danish and English.",
    ],
  },
];

const education = [
  {
    degree: "MSc, Digital Design & Interactive Technologies",
    school: "IT University of Copenhagen",
    when: "2024 – 2026",
    body: "Qualitative research, sociotechnical systems, research through design and human-centred digital technologies. Master's thesis in collaboration with EY.",
  },
  {
    degree: "BSc, Digital Design & Interactive Technologies",
    school: "IT University of Copenhagen",
    when: "2021 – 2024",
    body: "Co-design, UI design and concept development with industry partners.",
  },
];

/* expertise in a few readable lines rather than badges, research first */
const expertise = [
  { area: "UX research", items: "Qualitative interviews · Usability testing · Thematic analysis · Research synthesis · User needs" },
  { area: "UX & product design", items: "Information architecture · User flows · Interaction design · UI design · Design systems" },
  { area: "Methods & prototyping", items: "Co-design · Systems thinking · Figma · Figma Make · Claude Code · AI-assisted prototyping" },
  { area: "Languages", items: "Danish, native · English, fluent" },
];

export default function Contact() {
  return (
    <main className="flex min-h-screen flex-col">
      <SiteHeader />

      <section className="flex-1 bg-surface pt-32 sm:pt-40">
        <div className="mx-auto max-w-5xl px-5 sm:px-8">
          {/* masthead, matching the other pages */}
          <div className="flex items-baseline justify-between border-b border-brand/40 pb-3">
            <p className="text-sm font-semibold tracking-[0.14em] text-brand uppercase">Contact</p>
            <span className="text-xs tracking-[0.14em] text-ink-subtle uppercase">Copenhagen</span>
          </div>

          {/* ═══════ 01 · let's connect ═══════ */}
          {/* side by side from lg: at tablet widths the contact column would
              be too narrow to show the full email address */}
          <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-6">
            <div className="lg:col-span-6">
              <IndexLine number="01" label="Let's connect" />
              <h1 className="mt-6 text-[clamp(2.25rem,4.4vw,3.25rem)] leading-[1.02] font-bold tracking-[-0.035em] text-ink-strong">
                Have something in mind? <span className="text-brand">Let&apos;s talk.</span>
              </h1>
              <p className="mt-5 max-w-md text-base leading-relaxed text-ink-muted">
                Whether you&apos;re looking for a UX Researcher, a Product
                Designer or someone who connects both disciplines, I&apos;d love
                to hear from you. I&apos;m always curious about new challenges,
                meaningful collaborations and the people behind them.
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
                <a
                  href={email.href}
                  className="group inline-flex items-center gap-2 rounded-full bg-ink-strong px-5 py-2.5 text-sm font-semibold text-surface transition-transform duration-300 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand motion-reduce:transition-none"
                >
                  Email me
                  <Arrow className="transition-transform duration-300 group-hover:translate-x-0.5 motion-reduce:transition-none" />
                </a>
                <a
                  href={RESUME.href}
                  download
                  className="group inline-flex min-h-11 items-center gap-2 rounded-sm text-sm font-semibold text-ink-strong focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
                >
                  <DownloadIcon className="text-brand transition-transform duration-300 group-hover:translate-y-0.5 motion-reduce:transition-none" />
                  <span className="underline decoration-brand decoration-2 underline-offset-[6px]">Download resume</span>
                  <span className="text-xs font-normal text-ink-subtle">{RESUME.meta}</span>
                </a>
              </div>
            </div>

            <div className="max-w-xl lg:col-span-5 lg:col-start-8 lg:max-w-none lg:self-end">
              <ContactChannels />
            </div>
          </div>

          {/* ═══════ 02 · experience ═══════ */}
          <div className="mt-24 sm:mt-28">
            <IndexLine number="02" label="Experience" />

            {/* TechBBQ leads: most recent and most directly UX */}
            <article className="mt-8 grid grid-cols-1 gap-6 border-t border-ink-strong/80 pt-8 md:grid-cols-12">
              <div className="md:col-span-4">
                <h2 className="text-[clamp(1.75rem,3vw,2.25rem)] leading-[1.05] font-bold tracking-[-0.03em] text-ink-strong">
                  TechBBQ
                </h2>
                <p className="mt-2 text-sm font-medium text-ink-strong">
                  UX Research &amp; Information Architecture Consultant
                </p>
                <p className="mt-1 text-sm text-ink-subtle">Sep 2026 – present</p>
              </div>
              {/* present tense: an ongoing engagement. The figures live in the
                  case study, not here. */}
              <div className="md:col-span-8">
                <p className="text-lg leading-relaxed text-ink-strong">
                  Leading UX research and design for an internal Tool Hub that
                  brings together tools, organisational knowledge and onboarding
                  resources for employees, volunteers and interns.
                </p>
                <p className="mt-3 text-[0.95rem] leading-relaxed text-ink-muted">
                  My work spans interviews, research synthesis, information
                  architecture, card sorting, prototyping and iterative usability
                  testing. Findings inform design decisions, MVP priorities and
                  recommendations for further development.
                </p>
                <Link
                  href="/projects/5"
                  className="group mt-4 inline-flex min-h-11 items-center gap-2 rounded-sm text-sm font-semibold text-ink-strong focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
                >
                  <span className="underline decoration-brand decoration-2 underline-offset-[6px]">Read the TechBBQ case study</span>
                  <Arrow className="text-brand transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none" />
                </Link>
              </div>
            </article>

            {/* earlier roles: shorter, side by side */}
            <div className="mt-8 grid grid-cols-1 divide-y divide-line border-t border-line md:grid-cols-2 md:divide-x md:divide-y-0">
              {earlier.map((job, i) => (
                <article key={job.org} className={`py-7 ${i === 0 ? "md:pr-8" : "md:pl-8"}`}>
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <h3 className="text-lg font-bold tracking-[-0.015em] text-ink-strong">{job.org}</h3>
                    <span className="text-sm text-ink-subtle">{job.when}</span>
                  </div>
                  <p className="mt-1 text-sm font-medium text-ink-strong">{job.role}</p>
                  <ul className="mt-3 space-y-1.5">
                    {job.points.map((point) => (
                      <li key={point} className="flex gap-3 text-[0.95rem] leading-relaxed text-ink-muted">
                        <span aria-hidden className="mt-[0.7em] h-px w-3 shrink-0 bg-brand" />
                        {point}
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>

          {/* ═══════ 03 · education & expertise ═══════ */}
          <div className="mt-20 sm:mt-24">
            <IndexLine number="03" label="Education & Expertise" />
          </div>
          <div className="mt-8 grid grid-cols-1 gap-12 md:grid-cols-12 md:gap-6">
            <div className="md:col-span-5">
              <h2 className="text-sm font-semibold text-ink-strong">Education</h2>
              <ol className="mt-3 divide-y divide-line border-t border-ink-strong/80">
                {education.map((e) => (
                  <li key={e.degree} className="py-5">
                    <div className="flex items-baseline justify-between gap-4">
                      <h3 className="text-base font-bold tracking-[-0.01em] text-ink-strong">{e.degree}</h3>
                      <span className="shrink-0 text-sm text-ink-subtle tabular-nums">{e.when}</span>
                    </div>
                    <p className="mt-0.5 text-sm text-ink-subtle">{e.school}</p>
                    <p className="mt-2 text-[0.95rem] leading-relaxed text-ink-muted">{e.body}</p>
                  </li>
                ))}
                {/* a short course, set lighter than the degrees above it */}
                <li className="flex items-baseline justify-between gap-4 py-4">
                  <p className="text-sm text-ink-muted">
                    <span className="font-semibold text-ink-strong">Communication &amp; Storytelling</span>
                    <span className="text-ink-subtle"> · Aftryk, course</span>
                  </p>
                </li>
              </ol>
            </div>

            <div className="md:col-span-6 md:col-start-7">
              <h2 className="text-sm font-semibold text-ink-strong">Expertise</h2>
              <dl className="mt-3 divide-y divide-line border-t border-ink-strong/80">
                {expertise.map((x) => (
                  /* label above the line on phones, beside it from sm up */
                  <div key={x.area} className="grid grid-cols-1 gap-1.5 py-4 sm:grid-cols-[8.5rem_1fr] sm:gap-4">
                    <dt className="text-xs font-medium tracking-[0.14em] text-ink-subtle uppercase">{x.area}</dt>
                    <dd className="text-[0.95rem] leading-relaxed text-ink-strong">{x.items}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>

        {/* ═══════ 04 · let's work together: the page's last word ═══════ */}
        <div className="mt-24 bg-brand text-surface sm:mt-28">
          <div className="mx-auto grid max-w-5xl grid-cols-1 items-end gap-8 px-5 py-14 sm:px-8 sm:py-16 md:grid-cols-12 md:gap-6">
            <div className="md:col-span-8">
              <p className="flex items-center gap-3 text-xs font-semibold tracking-[0.14em] uppercase opacity-80">
                <span className="tabular-nums">04</span>
                <span aria-hidden className="h-px w-[30px] bg-current" />
                <span>Let&apos;s work together</span>
              </p>
              <h2 className="mt-4 text-[clamp(2rem,4.2vw,3.25rem)] leading-[1.02] font-bold tracking-[-0.035em]">
                Let&apos;s make something meaningful.
              </h2>
              <p className="mt-4 max-w-md text-base leading-relaxed opacity-85">
                Have a challenge worth exploring? I&apos;d love to hear about it.
              </p>
            </div>
            <div className="md:col-span-4 md:flex md:justify-end">
              <a
                href={email.href}
                className="group inline-flex items-center gap-2 rounded-full bg-surface px-6 py-3 text-sm font-semibold text-brand transition-transform duration-300 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-surface motion-reduce:transition-none"
              >
                Email me
                <Arrow className="transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

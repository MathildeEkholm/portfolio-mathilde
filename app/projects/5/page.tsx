import Image from "next/image";
import SiteHeader from "../../components/SiteHeader";
import DiagramLightbox from "../../components/DiagramLightbox";

export const metadata = {
  title: "TechBBQ Tool Hub — Mathilde Ekholm",
  description:
    "A research-based internal hub for TechBBQ's tools, knowledge and onboarding.",
};

// Approved by TechBBQ for portfolio use. Its sharing must stay public, or
// visitors following the link land on a sign-in wall.
const PROTOTYPE_URL = "https://claude.ai/artifact/Xbei1u4mrZiKiGUuJmdbSA";

const focus = [
  "UX Research",
  "Information Architecture",
  "Prototyping",
  "Usability Testing",
  "Onboarding",
];

const meta = [
  {
    label: "Role",
    value: "UX Research & Information Architecture Consultant",
  },
  { label: "Focus", value: focus.join(" · ") },
  /* an ongoing engagement, matching the Contact page and resume */
  { label: "Timeline", value: "September 2026 – present" },
  {
    label: "Team",
    value:
      "Sole designer and researcher, supervised by TechBBQ's AI Lead & Senior Digital Designer",
  },
];

const headline = [
  { value: "86.9", label: "Average SUS score, against an industry average of 68" },
  { value: "3", label: "Information architectures tested before the final one" },
  { value: "4", label: "Rounds of testing: card sort, V1 test, tree test, V2 test" },
  { value: "12", label: "Iterations after testing, each traced to a finding" },
];

const observations = [
  {
    title: "No single starting point",
    body: "Employees open their day in different places: email, calendar, LinkedIn, the ticket platform, Airtable, Asana, or a doc of bookmarks.",
  },
  {
    title: "Personal workarounds",
    body: "People keep their own bookmark collections and link documents, so knowledge of what exists stays in individual heads.",
  },
  {
    title: "Access is not enough",
    body: "Staff wanted to understand what a tool is for and how to get started, not just have a login.",
  },
  {
    title: "Different roles, different needs",
    body: "Fundraising, growth, partnerships and investor relations each rely on different combinations of tools and information.",
  },
];

const roundOneFindings = [
  {
    finding: "The workday has no single starting point",
    implication: "Help people orient themselves at the start of the day, not just list tools.",
  },
  {
    finding: "Employees create their own ways of accessing tools",
    implication: "Provide a shared, persistent entry point to tools and resources.",
  },
  {
    finding: "Access alone is not enough",
    implication: "Help people find, understand, learn and then use each tool.",
  },
  {
    finding: "One shared hub needs to support different workflows",
    implication: "A common foundation, with role-relevant tools easy to reach.",
  },
];

const iaSteps = [
  {
    label: "IA 01",
    title: "Three questions",
    body: "Home (what needs my attention today?), Tools (where do I go to get something done?) and Knowledge (how do we do things here?). An open card sort with four participants showed that people placed the same resource in different contexts, so the Hub needed several routes to one resource rather than one rigid location.",
  },
  {
    label: "IA 02",
    title: "Multiple paths, tested in a clickable prototype",
    body: "Brand resources grouped by work context, tool guidance moved next to each tool, and onboarding turned into a journey. Usability tests with four employees showed the core resources were findable, but the line between Tools and Knowledge was unclear, and onboarding wasn't seen as a place to start.",
  },
  {
    label: "IA 03",
    title: "A fourth section, two views",
    body: "Onboarding & Transitions became its own section, and the Hub gained an Employee and a Volunteer/intern view, since HR saw volunteers and interns as the biggest onboarding gap. A tree test found two weak labels, which I fixed before building V2.",
  },
];

const sections = [
  {
    name: "Home",
    question: "What needs my attention?",
    body: "Quick Access to your own tools at the top, an entry into onboarding for new starters, an optional one-minute tour and a short overview of your day.",
    image: "/images/techbbq/01-home.jpg",
  },
  {
    name: "Tools",
    question: "What do I need to use?",
    body: "Work platforms and internal tools you add yourself, tools grouped by team with an “Add all” shortcut, short guidance on how to use each one, and a place for feedback and bug reports.",
    image: "/images/techbbq/02-tools.jpg",
  },
  {
    name: "Handbook",
    question: "What do I need to know?",
    body: "About TechBBQ, with Teams & Responsibilities, How We Work and Policies, and Your role, plus a knowledge base for looking things up.",
    image: "/images/techbbq/03-handbook.jpg",
  },
  {
    name: "Onboarding & Transitions",
    question: "Where am I in my journey at TechBBQ?",
    body: "A six-step onboarding journey for new employees, and guidance for leaving, changing role, going on leave or covering for someone.",
    image: "/images/techbbq/04-onboarding-transitions.jpg",
  },
];

const decisions = [
  {
    title: "Onboarding gets its own section, and stays useful after week one",
    body: "In the first test, people didn't see onboarding as a starting point and wanted to come back to it later. In the tree test it was found straight away, and in the V2 test three of four participants went there first when asked to imagine being new. The journey builds on the welcome and first day HR already runs well, and adds a place to return to in the weeks after: six short steps, short videos instead of long text, and no “I have read this” checkboxes. Only real setup actions can be ticked off.",
    image: "/images/techbbq/05-onboarding-journey.jpg",
  },
  {
    title: "“Handbook”, not “Wiki”",
    body: "“Knowledge” felt abstract in the first test, and “Wiki” was questioned or read as Wikipedia by all four V2 participants. One suggested “Handbook”, and another said “employee handbook” without prompting. The section is now grouped into About TechBBQ and Your role, which also fixes the overlap the tree test found.",
  },
  {
    title: "Home supports the work people already do",
    body: "People start their day in email, calendar and Airtable, and the Hub shouldn't compete with that. Home became a short overview that sends you onwards, with Quick Access moved to the top after two participants missed it lower down.",
  },
  {
    title: "One place to see who does what",
    body: "Participants asked less for an onboarding journey than for one place to look things up: who does what across departments, and what their own role covers. Teams & Responsibilities was one of the strongest results in the tree test.",
  },
  {
    title: "Everyone builds their own toolbox",
    body: "Workflows differ a lot between roles, so a fixed list doesn't fit. Nothing is pre-selected: you add the tools you use and they appear in Quick Access. Tools by team gives new starters a starting point. In the V2 test, finding and adding tools needed no help.",
  },
];

const sus = [
  { role: "New employee", session: "In person, tasks", version: "V2.0", score: "95" },
  { role: "Program lead", session: "In person, tasks", version: "V2.0", score: "100" },
  { role: "Employee", session: "Online, walkthrough", version: "V2.2", score: "65" },
  { role: "Project manager", session: "In person, tasks", version: "V2.2", score: "87.5" },
];

const changes = [
  { finding: "“Wiki” read as Wikipedia", change: "Renamed to Handbook" },
  { finding: "Quick Access missed or found only after scrolling (2 of 4)", change: "Moved to the top of Home" },
  { finding: "Less tech-confident users wanted an introduction (2 of 4)", change: "Optional one-minute tour of the Hub" },
  { finding: "A search for “reimbursement” found nothing", change: "Search covers Handbook articles, everyday words and small typos" },
  { finding: "New staff don't know which tools their team uses", change: "Tools by team, with “Your team” and “Add all”" },
  { finding: "Bug reporting found only by guessing", change: "A clear “Report a bug” link on Home" },
  { finding: "Cross-department meetings feel overwhelming when new", change: "Your buddy joins your first cross-department meetings" },
];

const praise = [
  { quote: "I think this would be a huge help. Far better than what we have now.", who: "Employee (translated from Danish)" },
  { quote: "I feel like it's really eye-friendly, brain-friendly, if that's even a thing. Kind of like brightens your day.", who: "Program lead" },
  { quote: "It's useful for the first employee, so then they don't have to talk to everyone and see what everything is.", who: "Project manager" },
];

const tiers = [
  {
    tier: "Core (MVP)",
    modules: "Tools with Quick Access, the Handbook with Teams & Responsibilities and Policies, employee onboarding, and Transitions.",
    why: "Strongest evidence across research and all four tests, and mostly content rather than integration.",
  },
  {
    tier: "Recommended next",
    modules: "Tools by team, existing internal tools and templates linked in, bug reports and a suggestion box, buddy, Hub tour and the Volunteer/intern view.",
    why: "Clear value and low effort, but the Hub works without them.",
  },
  {
    tier: "Future",
    modules: "A personal overview on Home, an AI briefing, a digest of relevant Slack updates and deeper integrations.",
    why: "Need integrations, consent or management decisions first.",
  },
];

const reflections = [
  {
    title: "Labels are where IA succeeds or fails",
    body: "The structure held up from the first card sort, but words like “Knowledge”, “Wiki” and “Extra” caused most of the friction. Testing the same IA three ways showed me that a good structure with an unclear label still fails.",
  },
  {
    title: "Centralisation only helps when it saves effort",
    body: "My first instinct was to bring everything into the Hub. Participants pushed back: an extra click before Airtable is friction, not value. That reframed Home from a dashboard that replaces your tools to a short overview that sends you to them.",
  },
  {
    title: "Research can change the scope, for good reasons",
    body: "The brief was a tools portal. The interviews kept pointing to onboarding and to knowing who does what, so Onboarding & Transitions became a section of its own.",
  },
  {
    title: "AI-assisted prototyping raised the fidelity of my tests",
    body: "Coding V2 with Claude let me test a realistic prototype and ship fixes between sessions, from V2.0 to V2.3 in about a week. I stayed responsible for every design decision and all the content. It also taught me to be careful: a polished prototype can earn praise for its look, so I paired SUS with task observation.",
  },
  {
    title: "Small samples need honest reporting",
    body: "Four participants per round shows a direction, not a proof. Next time I'd recruit five per round, pilot the tree test wording, and test the volunteer view earlier.",
  },
];

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-xs font-medium uppercase tracking-[0.12em] text-ink-subtle">
      {children}
    </p>
  );
}

function Quote({ quote, who }: { quote: string; who: string }) {
  return (
    <blockquote className="border-l-2 border-brand/30 pl-6 text-lg italic leading-relaxed text-ink">
      &ldquo;{quote}&rdquo;
      <footer className="mt-3 text-sm not-italic text-ink-subtle">{who}</footer>
    </blockquote>
  );
}

// A desktop screenshot in a light browser chrome, so the dark prototype reads
// as a product on the page rather than a dark block.
function Screen({ src, alt, priority }: { src: string; alt: string; priority?: boolean }) {
  return (
    <div className="overflow-hidden rounded-xl bg-[#1c1c1e] shadow-[0_24px_60px_-24px_rgba(0,0,0,0.5)] ring-1 ring-black/10">
      <div className="flex items-center gap-1.5 px-3.5 py-2.5" aria-hidden="true">
        <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
        <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
        <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
      </div>
      <Image
        src={src}
        alt={alt}
        width={2880}
        height={1800}
        priority={priority}
        sizes="(min-width: 1024px) 960px, 100vw"
        className="h-auto w-full"
      />
    </div>
  );
}

function PrototypeLink() {
  return (
    <a
      href={PROTOTYPE_URL}
      target="_blank"
      rel="noreferrer"
      className="group inline-flex items-center gap-2 rounded-full bg-brand px-5 py-2.5 text-sm font-medium text-surface transition-opacity duration-200 hover:opacity-90"
    >
      Try the prototype
      <svg
        width="14"
        height="14"
        viewBox="0 0 16 16"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        className="transition-transform duration-200 group-hover:-translate-y-px group-hover:translate-x-px motion-reduce:transition-none"
      >
        <path d="M13 9.5v3a1.5 1.5 0 0 1-1.5 1.5h-8A1.5 1.5 0 0 1 2 12.5v-8A1.5 1.5 0 0 1 3.5 3h3" />
        <path d="M9.5 2H14v4.5M14 2 7.5 8.5" />
      </svg>
    </a>
  );
}

function Photo({
  src,
  alt,
  width,
  height,
  caption,
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
}) {
  return (
    <figure>
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        sizes="(min-width: 768px) 480px, 100vw"
        className="h-auto w-full rounded-2xl ring-1 ring-line-soft"
      />
      {caption && (
        <figcaption className="mt-3 text-sm text-ink-subtle">{caption}</figcaption>
      )}
    </figure>
  );
}

export default function TechBBQCaseStudy() {
  return (
    <main className="flex min-h-screen flex-col">
      <SiteHeader />

      {/* 1. Hero */}
      <section className="bg-surface pb-20 pt-28 sm:pt-32">
        <div className="mx-auto max-w-5xl px-5 sm:px-8">
          <p className="text-sm font-medium uppercase tracking-[0.09em] text-brand-soft">
            UX Research & Information Architecture
          </p>
          <h1 className="mt-4 text-4xl font-semibold text-brand sm:text-5xl">
            TechBBQ Tool Hub
          </h1>
          <p className="mt-6 max-w-3xl text-2xl leading-snug text-ink-muted sm:text-3xl">
            One place to start the workday: a research-based internal hub for
            TechBBQ&apos;s tools, knowledge and onboarding.
          </p>
          <p className="mt-4 text-lg text-ink-subtle">2026</p>

          <div className="mt-10 grid gap-6 border-t border-black/5 pt-8 sm:grid-cols-2 lg:grid-cols-4">
            {meta.map((item) => (
              <div key={item.label}>
                <p className="text-xs font-medium uppercase tracking-[0.12em] text-ink-subtle">
                  {item.label}
                </p>
                <p className="mt-2 text-base text-ink-muted">{item.value}</p>
              </div>
            ))}
          </div>

          <div className="mt-12">
            <Screen
              src="/images/techbbq/01-home.jpg"
              alt="Home page of the TechBBQ Tool Hub prototype, with Quick Access to the user's own tools"
              priority
            />
            <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
              <p className="text-sm text-ink-subtle">
                The portfolio version of the prototype, approved by TechBBQ. The
                persona and content are examples.
              </p>
              <PrototypeLink />
            </div>
          </div>

          <h2 className="mt-20 max-w-3xl text-2xl font-semibold leading-snug text-brand sm:text-3xl">
            From scattered bookmarks to one internal home
          </h2>
          <div className="mt-6 grid max-w-4xl gap-6 md:grid-cols-2">
            <p className="text-lg leading-relaxed text-ink-muted">
              TechBBQ runs Scandinavia&apos;s largest startup and tech event. A
              small year-round team is joined by a large wave of volunteers and
              interns before each edition, and everyone works across many tools
              that don&apos;t talk to each other.
            </p>
            <p className="text-lg leading-relaxed text-ink-muted">
              Over about ten weeks, I researched how staff find their tools and
              knowledge, tested three information architectures, and designed a
              high-fidelity prototype of one internal hub, ending in a handover
              to the team and HR.
            </p>
          </div>

          <dl className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {headline.map((item) => (
              <div key={item.label} className="border-t border-brand/25 pt-5">
                <dt className="sr-only">{item.label}</dt>
                <dd>
                  <span className="block text-4xl font-semibold text-brand">
                    {item.value}
                  </span>
                  <span className="mt-2 block text-base leading-relaxed text-ink-muted">
                    {item.label}
                  </span>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* 2. The problem */}
      <section className="bg-surface-muted py-20">
        <div className="mx-auto max-w-5xl px-5 sm:px-8">
          <Eyebrow>The problem</Eyebrow>
          <h2 className="mt-4 max-w-3xl text-3xl font-semibold leading-snug text-brand">
            No single place to start the day, find a tool or look something up
          </h2>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-ink-muted">
            New starters get a warm welcome and a well-run first day from HR,
            but afterwards there is no one place to go back to, especially when
            people join in the busy months before the event.
          </p>

          <div className="mt-14 grid gap-6 md:grid-cols-2">
            {observations.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl bg-surface p-7 ring-1 ring-line-soft"
              >
                <h3 className="text-base font-semibold text-brand">{item.title}</h3>
                <p className="mt-3 text-base leading-relaxed text-ink-muted">
                  {item.body}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-14 grid gap-10 md:grid-cols-2">
            <Quote
              quote="Nobody knows what useful things actually exist."
              who="New employee (translated from Danish)"
            />
            <Quote
              quote="If you go to a meeting that is full of people from other departments and you don't know how they work, it can be, if you are new, a bit overwhelming."
              who="Program lead"
            />
          </div>

          <p className="mx-auto mt-16 max-w-3xl text-center text-2xl leading-snug text-brand sm:text-3xl">
            How might one shared entry point support different roles without
            becoming another overwhelming collection of links?
          </p>
        </div>
      </section>

      {/* 3. Round 1: understand the work */}
      <section className="bg-surface py-20">
        <div className="mx-auto max-w-5xl px-5 sm:px-8">
          <Eyebrow>Process · Round 1</Eyebrow>
          <h2 className="mt-4 max-w-3xl text-3xl font-semibold leading-snug text-brand">
            Understanding the work before structuring it
          </h2>
          <div className="mt-6 grid max-w-4xl gap-6 md:grid-cols-2">
            <p className="text-lg leading-relaxed text-ink-muted">
              The project ran in three rounds of research, test and change. I
              started by interviewing five employees across strategy and
              fundraising, partnerships, growth and investor relations about how
              they start the day and where they get stuck, plus the HR lead
              about onboarding and handovers.
            </p>
            <p className="text-lg leading-relaxed text-ink-muted">
              I clustered the notes in an affinity map and turned the themes
              into four findings, each with a design implication.
            </p>
          </div>

          <div className="mt-12 divide-y divide-line-soft border-y border-line-soft">
            {roundOneFindings.map((item, i) => (
              <div key={item.finding} className="grid gap-3 py-6 md:grid-cols-[3rem_1fr_1fr] md:gap-8">
                <p className="text-sm font-semibold tracking-[0.08em] text-brand-soft">
                  {String(i + 1).padStart(2, "0")}
                </p>
                <p className="text-lg font-semibold leading-snug text-brand">
                  {item.finding}
                </p>
                <p className="text-base leading-relaxed text-ink-muted">
                  <span className="font-medium text-ink">Design implication:</span>{" "}
                  {item.implication}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-16 grid gap-10 md:grid-cols-2">
            <Photo
              src="/images/techbbq/card-sort-1.jpg"
              alt="Open card sort on a desk: handwritten cards for tools and resources grouped under sticky-note categories"
              width={2000}
              height={1555}
            />
            <Photo
              src="/images/techbbq/card-sort-2.jpg"
              alt="A second participant's card sort, with groups such as practical setup, brand and daily workflow"
              width={2000}
              height={1558}
            />
          </div>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-ink-muted">
            In an open card sort, four participants grouped the Hub&apos;s
            content in their own way. Brand resources and work platforms formed
            clear groups, and onboarding was its own context. But the same item
            often landed in different places, which became the key insight of
            the round.
          </p>

          <p className="mt-12 border-l-2 border-brand/40 py-1 pl-6 text-xl leading-relaxed text-ink sm:text-2xl">
            <span className="font-semibold text-brand">Key insight:</span>{" "}
            Multiple paths matter. The Hub should offer several routes to one
            resource, through navigation, shortcuts and search, rather than one
            rigid location.
          </p>
        </div>
      </section>

      {/* 4. Rounds 2 and 3: evolving the IA */}
      <section className="bg-surface-muted py-20">
        <div className="mx-auto max-w-5xl px-5 sm:px-8">
          <Eyebrow>Process · Rounds 2 and 3</Eyebrow>
          <h2 className="mt-4 max-w-3xl text-3xl font-semibold leading-snug text-brand">
            Three information architectures, each tested
          </h2>

          <ol className="mt-12 grid gap-10 md:grid-cols-3">
            {iaSteps.map((step) => (
              <li key={step.label}>
                <p className="text-sm font-semibold tracking-[0.08em] text-brand-soft">
                  {step.label}
                </p>
                <h3 className="mt-3 text-xl font-semibold leading-snug text-brand">
                  {step.title}
                </h3>
                <p className="mt-4 text-base leading-relaxed text-ink-muted">
                  {step.body}
                </p>
              </li>
            ))}
          </ol>

          <div className="mt-14 grid gap-10 md:grid-cols-2">
            <Quote
              quote="If you can reduce three tabs to two, that's way better."
              who="Employee, V1 usability test"
            />
            <Quote quote="The word knowledge, it's weird." who="Employee, V1 usability test" />
          </div>
        </div>

        <DiagramLightbox
          src="/images/techbbq/ia-03.png"
          alt="Information architecture hypothesis 03 for the TechBBQ Tool Hub"
          width={8000}
          height={3282}
          caption="IA hypothesis 03, before the tree test. Expand to read the individual nodes. “Knowledge” later became the Handbook."
        />

        <div className="mx-auto max-w-5xl px-5 sm:px-8">
          <div className="mt-16 grid items-center gap-10 md:grid-cols-2">
            <Photo
              src="/images/techbbq/presenting-ia.jpg"
              alt="Mathilde presenting the four main areas of the proposed information architecture to the team"
              width={2400}
              height={1800}
              caption="Presenting the proposed IA to the team."
            />
            <div>
              <h3 className="text-xl font-semibold text-brand">
                A tree test before building
              </h3>
              <p className="mt-4 text-lg leading-relaxed text-ink-muted">
                An unmoderated tree test in Useberry gave 64% correct answers
                (18 of 28, four completed participants). Onboarding and Teams
                & Responsibilities were found directly and with high
                confidence.
              </p>
              <p className="mt-4 text-lg leading-relaxed text-ink-muted">
                It also pointed to two weak labels: the Wiki&apos;s sub-items
                overlapped, and “Extra” didn&apos;t say what was under it. I
                fixed both before building V2.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. The solution */}
      <section className="bg-surface py-20">
        <div className="mx-auto max-w-5xl px-5 sm:px-8">
          <Eyebrow>The solution</Eyebrow>
          <h2 className="mt-4 max-w-3xl text-3xl font-semibold leading-snug text-brand">
            Four sections, each answering one question
          </h2>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-ink-muted">
            V2 is a high-fidelity, fully clickable prototype. I designed the
            structure, flows and content, and used Claude as an AI coding
            partner to build it in HTML, CSS and JavaScript, then iterated on it
            after each test. Each section has its own colour, so people always
            know where they are, and global search works across everything.
          </p>

          <div className="mt-16 space-y-20">
            {sections.map((section, i) => (
              <div
                key={section.name}
                className="grid items-center gap-8 md:grid-cols-[1fr_1.6fr] md:gap-12"
              >
                <div className={i % 2 === 1 ? "md:order-2" : undefined}>
                  <p className="text-sm font-semibold tracking-[0.08em] text-brand-soft">
                    {String(i + 1).padStart(2, "0")} · {section.name}
                  </p>
                  <h3 className="mt-3 text-2xl font-semibold leading-snug text-brand">
                    {section.question}
                  </h3>
                  <p className="mt-4 text-lg leading-relaxed text-ink-muted">
                    {section.body}
                  </p>
                </div>
                <Screen
                  src={section.image}
                  alt={`${section.name} section of the TechBBQ Tool Hub prototype`}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Key design decisions */}
      <section className="bg-surface-muted py-20">
        <div className="mx-auto max-w-5xl px-5 sm:px-8">
          <Eyebrow>Key design decisions</Eyebrow>
          <h2 className="mt-4 max-w-3xl text-3xl font-semibold leading-snug text-brand">
            Every decision backed by evidence
          </h2>

          <div className="mt-12">
            <Screen
              src={decisions[0].image!}
              alt="Employee onboarding overview with six steps and a step bar"
            />
          </div>

          <div className="mt-14 grid gap-x-12 gap-y-12 md:grid-cols-2">
            {decisions.map((d, i) => (
              <div key={d.title} className={i === 0 ? "md:col-span-2" : undefined}>
                <p className="text-sm font-semibold tracking-[0.08em] text-brand-soft">
                  {String(i + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-3 text-xl font-semibold leading-snug text-brand">
                  {d.title}
                </h3>
                <p
                  className={`mt-4 text-base leading-relaxed text-ink-muted ${i === 0 ? "max-w-3xl" : ""}`}
                >
                  {d.body}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-20 grid items-center gap-8 md:grid-cols-[1fr_1.6fr] md:gap-12">
            <div>
              <p className="text-sm font-semibold tracking-[0.08em] text-brand-soft">
                Volunteer/intern view
              </p>
              <h3 className="mt-3 text-2xl font-semibold leading-snug text-brand">
                Designed for the biggest onboarding gap
              </h3>
              <p className="mt-4 text-lg leading-relaxed text-ink-muted">
                Volunteers and interns arrive five or six at a time before the
                event, with training spread across departments. Their view has a
                countdown to TechBBQ 2027, next steps with progress, upcoming
                activities, a five-step onboarding and a handover guide for when
                they finish. This view is designed but not yet tested.
              </p>
            </div>
            <Screen
              src="/images/techbbq/07-home-volunteer.jpg"
              alt="Volunteer view of Home with a countdown to TechBBQ 2027 and next steps"
            />
          </div>
        </div>
      </section>

      {/* 7. Results */}
      <section className="bg-surface py-20">
        <div className="mx-auto max-w-5xl px-5 sm:px-8">
          <Eyebrow>Results</Eyebrow>
          <h2 className="mt-4 max-w-3xl text-3xl font-semibold leading-snug text-brand">
            An average SUS of 86.9, with the remaining friction in labels and
            placement
          </h2>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-ink-muted">
            I tested V2 with four employees in moderated sessions: nine tasks,
            questions about their own onboarding, a concept validation and the
            System Usability Scale. Above 80 is generally read as excellent.
          </p>

          <div className="mt-10 overflow-x-auto">
            <table className="w-full min-w-[520px] text-left">
              <thead>
                <tr className="border-b border-line text-xs uppercase tracking-[0.12em] text-ink-subtle">
                  <th className="py-3 pr-6 font-medium">Participant</th>
                  <th className="py-3 pr-6 font-medium">Session</th>
                  <th className="py-3 pr-6 font-medium">Version</th>
                  <th className="py-3 text-right font-medium">SUS</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line-soft">
                {sus.map((row) => (
                  <tr key={row.role} className="text-base text-ink-muted">
                    <td className="py-4 pr-6 font-medium text-ink">{row.role}</td>
                    <td className="py-4 pr-6">{row.session}</td>
                    <td className="py-4 pr-6">{row.version}</td>
                    <td className="py-4 text-right font-semibold text-brand">{row.score}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 max-w-3xl text-sm leading-relaxed text-ink-subtle">
            The 65 reflects low confidence with technology in general rather
            than difficulty: that participant rated the Hub easy and quick to
            learn. The 100 was answered aloud, so should be read with some
            caution.
          </p>

          <h3 className="mt-16 text-xl font-semibold text-brand">
            From finding to change, V2.1 to V2.3
          </h3>
          <div className="mt-6 divide-y divide-line-soft border-y border-line-soft">
            {changes.map((c) => (
              <div key={c.change} className="grid gap-2 py-4 md:grid-cols-2 md:gap-8">
                <p className="text-base leading-relaxed text-ink-muted">{c.finding}</p>
                <p className="text-base font-medium leading-relaxed text-ink">
                  <span aria-hidden="true" className="mr-2 text-brand">→</span>
                  {c.change}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-16 grid gap-10 md:grid-cols-3">
            {praise.map((p) => (
              <Quote key={p.quote} quote={p.quote} who={p.who} />
            ))}
          </div>

          <div className="mt-16 rounded-2xl bg-surface-muted p-8 sm:p-10">
            <h3 className="text-lg font-semibold text-brand">Honest limits</h3>
            <p className="mt-3 max-w-3xl text-base leading-relaxed text-ink-muted">
              Four participants per round, all employees. Participants saw
              different versions (V2.0 and V2.2), some content is placeholder,
              and some tasks needed a hint. The V2.3 changes and the
              Volunteer/intern view are not yet tested.
            </p>
          </div>
        </div>
      </section>

      {/* 8. Impact and next steps */}
      <section className="bg-surface-muted py-20">
        <div className="mx-auto max-w-5xl px-5 sm:px-8">
          <Eyebrow>Impact and next steps</Eyebrow>
          <h2 className="mt-4 max-w-3xl text-3xl font-semibold leading-snug text-brand">
            Start with a small core that works well
          </h2>
          <div className="mt-10 grid items-start gap-10 md:grid-cols-[1.4fr_1fr]">
            <div>
              <p className="text-lg leading-relaxed text-ink-muted">
                On 6 November 2026 I presented the work to the team and HR: what
                I did, the final IA and prototype with the evidence behind them,
                an MVP and a proposed roadmap, with a handover document for the
                next owner.
              </p>
              <p className="mt-4 text-lg leading-relaxed text-ink-muted">
                TechBBQ now has a validated structure, a working prototype and a
                module plan to decide from, instead of a vague wish for “one
                place for everything”. The research also gave HR and colleagues
                shared evidence about onboarding, tool overload and cross-team
                visibility.
              </p>
              <div className="mt-10">
                <Quote
                  quote="Rather start by building something a bit smaller that works well, and then build the rest on top."
                  who="Employee, V2 test (translated from Danish)"
                />
              </div>
            </div>
            <figure>
              <div className="grid grid-cols-2 gap-4">
                <Image
                  src="/images/techbbq/handover-title.jpg"
                  alt="Title slide of the handover presentation: TechBBQ Tool Hub, from research to prototype, and what to build next"
                  width={1800}
                  height={2400}
                  sizes="(min-width: 768px) 240px, 50vw"
                  className="h-auto w-full rounded-2xl ring-1 ring-line-soft"
                />
                <Image
                  src="/images/techbbq/handover-presenting.jpg"
                  alt="Mathilde presenting the handover to the team"
                  width={886}
                  height={1181}
                  sizes="(min-width: 768px) 240px, 50vw"
                  className="h-auto w-full rounded-2xl ring-1 ring-line-soft"
                />
              </div>
              <figcaption className="mt-3 text-sm text-ink-subtle">
                The handover presentation, 6 November 2026.
              </figcaption>
            </figure>
          </div>

          <div className="mt-16 grid gap-6 md:grid-cols-3">
            {tiers.map((t) => (
              <div key={t.tier} className="rounded-2xl bg-surface p-7 ring-1 ring-line-soft">
                <h3 className="text-base font-semibold text-brand">{t.tier}</h3>
                <p className="mt-3 text-base leading-relaxed text-ink-muted">{t.modules}</p>
                <p className="mt-4 text-sm leading-relaxed text-ink-subtle">{t.why}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Reflections */}
      <section className="bg-surface py-20">
        <div className="mx-auto max-w-5xl px-5 sm:px-8">
          <Eyebrow>Reflections</Eyebrow>
          <h2 className="mt-4 max-w-3xl text-3xl font-semibold leading-snug text-brand">
            What I learned
          </h2>
          <div className="mt-12 grid gap-x-12 gap-y-10 md:grid-cols-2">
            {reflections.map((r) => (
              <div key={r.title}>
                <h3 className="text-lg font-semibold leading-snug text-brand">{r.title}</h3>
                <p className="mt-3 text-base leading-relaxed text-ink-muted">{r.body}</p>
              </div>
            ))}
          </div>

          <div className="mt-20 flex flex-col items-start gap-6 rounded-2xl bg-surface-muted p-8 sm:flex-row sm:items-center sm:justify-between sm:p-10">
            <div>
              <h3 className="text-xl font-semibold text-brand">
                See the Tool Hub for yourself
              </h3>
              <p className="mt-2 text-base text-ink-muted">
                Switch between the Employee and Volunteer views from the profile
                menu.
              </p>
            </div>
            <PrototypeLink />
          </div>
        </div>
      </section>
    </main>
  );
}

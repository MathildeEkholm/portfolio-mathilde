export type ProcessStep = { title: string; description: string };

// A concrete interface decision and what it argues, so the case study points at
// the design rather than only describing the philosophy behind it.
export type Decision = { title: string; description: string; image?: string };

export type Project = {
  id: number;
  title: string;
  category: string;
  year: string;
  description: string;
  // Home page shows only featured projects; /projects lists everything.
  featured?: boolean;
  // Short line used as a case study's own banner, distinct from description.
  tagline?: string;
  // Disciplines applied, too many to fit the role/engagement/research trio.
  focus?: string[];
  // Optional so the existing case is unaffected
  question?: string;
  // An interactive prototype under public/, with the caption that describes
  // it. Only set where one exists; the [id] route renders the embed solely
  // for projects that have one. `emphasis` is a substring of `hint` picked
  // out in the brand colour, usually a control named in the prototype's UI.
  prototype?: { src: string; hint: string; emphasis?: string };
  role?: string[];
  engagement?: string;
  research?: string;
  decisions?: Decision[];
  overview: string;
  problem: string;
  solution: string;
  results: string[];
  image: string;
  // Shown on the overview page, framed in a device mock
  cover: string;
  coverDevice: "phone" | "laptop";
  process: ProcessStep[];
  tools: string[];
};

export const projects: Record<string, Project> = {
  "1": {
    id: 1,
    title: "Making Training Personal",
    category: "Product Design",
    year: "2024",
    description:
      "A redesigned Strava experience that prioritises clarity and relevance over feature density",
    featured: true,
    overview:
      "A comprehensive redesign of a digital product through collaborative user research and co-design methodology. This project demonstrates how involving users throughout the design process leads to more intuitive and effective interfaces.",
    problem:
      "The original product was difficult to navigate, with unclear information hierarchy and a lack of personalisation features. Users struggled to find relevant content and felt the interface didn't meet their individual needs.",
    solution:
      "I conducted extensive user interviews and co-design sessions to understand user mental models and preferences. This collaborative approach led to a complete redesign that prioritised personalisation, clear navigation, and intuitive user flows.",
    // Placeholder figures (satisfaction, support tickets, adoption) were removed:
    // nothing in the case study supports them. Add real outcomes here if any
    // are documented; the Strava page itself does not render this list.
    results: [],
    image: "/images/strava/codesign-workshop.png",
    cover: "/images/strava/01-training.png",
    coverDevice: "phone",
    process: [
      {
        title: "Research & Discovery",
        description:
          "Conducted 15+ user interviews to understand pain points, needs, and mental models. Created user personas and journey maps.",
      },
      {
        title: "Co-Design Sessions",
        description:
          "Held participatory design workshops where users directly contributed to wireframe design and feature prioritisation.",
      },
      {
        title: "Prototyping & Iteration",
        description:
          "Developed interactive prototypes and conducted multiple rounds of user testing, iterating based on feedback.",
      },
      {
        title: "Implementation Support",
        description:
          "Collaborated with the development team to ensure design fidelity and provided specifications for complex interactions.",
      },
    ],
    tools: ["Figma", "Miro", "Adobe XD", "UserTesting"],
  },
  "3": {
    id: 3,
    title: "Designing AI for Organisational Sensemaking",
    category: "AI & Product Design",
    year: "2026",
    description:
      "A conceptual AI-powered workspace exploring how AI can facilitate organisational sensemaking",
    featured: true,
    question:
      "How might AI help teams build shared understanding instead of simply generating answers?",
    role: [
      "Product Designer",
      "UX Researcher",
      "Interaction Designer",
      "Visual Designer",
    ],
    engagement: "Independent product concept",
    research: "Master's thesis research, covered by a confidentiality agreement",
    decisions: [
      {
        title: "Missing perspectives",
        image: "/images/loom/loom-missing-perspectives.png",
        description:
          "The interface reports what it does not know. Sales and Customer sit as visibly empty sectors on the canvas, and every signal lists the viewpoints its reading excludes. Most AI products hide their coverage gaps, because gaps undercut the impression of completeness.",
      },
      {
        title: "One possible interpretation",
        image: "/images/loom/loom-one-possible-interpretation.png",
        description:
          "The label does the arguing. Readings are offered for discussion rather than presented as conclusions, and the AI keeps a hedged voice throughout: a pattern may be related, you may want to compare these perspectives. When two groups describe the same thing differently, that difference is kept and named rather than resolved away.",
      },
      {
        title: "Claims you can audit",
        image: "/images/loom/loom-claims-you-can-audit.png",
        description:
          "Every AI insight links back to the evidence beneath it. Clicking show me highlights the specific observations a claim rests on, one per source group, so the reader can check the reasoning instead of trusting it.",
      },
      {
        title: "The box the AI leaves empty",
        image: "/images/loom/loom-shared-interpretation-full.png",
        description:
          "In a sensemaking session, the most important field in the product is the one the system deliberately does not fill in. LOOM gathers the evidence; the team writes what it means. Experiments are framed as small tests to learn more, explicitly not as actions or recommendations.",
      },
    ],
    overview:
      "LOOM is a conceptual AI-powered workspace designed to support organisational sensemaking rather than information retrieval. It explores how AI can augment human interpretation while preserving uncertainty, context and collaboration.",
    problem:
      "Customer feedback, retrospectives, Slack conversations and research sit in different places, and AI tools summarise them without showing how relationships and perspectives shape a decision. They optimise for certainty, which is the wrong instinct for problems that are genuinely ambiguous.",
    solution:
      "Instead of a dashboard, LOOM visualises knowledge as a network of relationships: observations connect to emerging signals, and perspectives supply the context teams need to interpret them together. I designed it with AI as a collaborator, using Figma Make and AI-assisted exploration for the visual language, which put me in the same relationship to AI that the product proposes: a partner in interpretation rather than a source of answers.",
    results: [
      "A relationship-centred interaction model where the network itself becomes the primary interface",
      "The LOOM Design Language, a visual grammar built from primitive elements that unifies branding, interface and interaction",
      "A concept in which uncertainty, multiple perspectives and organisational relationships are first-class design elements rather than problems to eliminate",
    ],
    prototype: {
      src: "/loom/index.html",
      hint: "Live prototype — hover a signal to isolate it, or click show me to trace a claim.",
      emphasis: "show me",
    },
    image: "/images/loom/knowledge-network-16x10.png",
    cover: "/images/loom/knowledge-network-16x10.png",
    coverDevice: "laptop",
    process: [
      {
        title: "Research",
        description:
          "LOOM builds on research insights from my master's thesis, carried out with an industry partner. That study is covered by a confidentiality agreement and cannot be shown here, so this case presents the design thinking it informed rather than the underlying research. The work draws on organisational sensemaking, AI-assisted collaboration, complex sociotechnical systems, Actor-Network Theory and knowledge visualisation, and on the relationships between people, systems and organisational processes.",
      },
      {
        title: "Iteration & Reflection",
        description:
          "The concept went through three iterations. The first was a narrative, evidence-first flow built around attributed quotes and the perspectives a reading was missing. The second replaced it with a spatial knowledge network, which made relationships visible but lost the evidence trail that made the first version trustworthy. The current design is a synthesis of both: position encodes whose perspective a signal comes from, while every claim still links back to the observations beneath it.",
      },
    ],
    tools: ["Figma", "Figma Make", "AI-assisted Design Exploration"],
  },
  "4": {
    id: 4,
    title: "GreenMobility",
    tagline: "Same map. Different moment.",
    category: "UX/UI Design",
    year: "2026",
    description:
      "Redesigning a car sharing app around user context rather than features",
    question:
      "How might the experience surface the right functionality based on what the user is trying to do, and when they need it?",
    role: ["UX/UI Designer"],
    focus: [
      "UX Research",
      "Information Architecture",
      "Interaction Design",
      "UI Design",
      "Prototyping",
      "User Testing",
    ],
    engagement: "Independent redesign concept",
    overview:
      "GreenMobility is built around a simple task: finding and using a car. Supporting that task, however, often required navigating between features organised around the system rather than the user's current situation. This redesign reorganises the experience around the two moments that matter most: before a trip and during a trip.",
    problem:
      "The functionality was already there. Core mobility tasks sat alongside account settings, benefits, payment and support, and important functionality could require users to know where a feature lived before they could use it.",
    solution:
      "Rather than adding another layer of primary navigation, the map stays the anchor and adapts between two states. Before a trip it supports finding and choosing a car; during a trip it surfaces status, vehicle information and immediate support.",
    results: [
      "Reorganised the information architecture around user intent rather than system structure",
      "Surfaced decision critical information, walking distance and battery level, at the point of choosing a car",
      "Treated an active trip as a state of the core map rather than a separate destination",
      "Made support contextually available during a booking",
    ],
    image: "/images/greenmobility/01-find-car.png",
    cover: "/images/greenmobility/05-in-trip-expanded.png",
    coverDevice: "phone",
    process: [
      {
        title: "Mapping the existing architecture",
        description:
          "Mapped how functionality was organised and accessed before changing any screens, which reframed the work from a screen redesign into an information architecture problem.",
      },
      {
        title: "Early concept and scenario testing",
        description:
          "Built a four area concept and used scenario based testing to check whether users could predict where key functionality would live.",
      },
      {
        title: "Reframing around context",
        description:
          "Testing showed needs change with the moment, so the question shifted from where each feature should live to what the user needs right now.",
      },
      {
        title: "Designing the adaptive interface",
        description:
          "Used the bottom sheet as the interaction layer, changing its hierarchy with context while keeping the map continuously accessible.",
      },
    ],
    tools: ["Figma"],
  },
  "5": {
    id: 5,
    title: "TechBBQ Tool Hub",
    tagline: "One place to start the workday.",
    category: "UX Research & Information Architecture",
    year: "2026",
    description:
      "A research-based internal hub for TechBBQ's tools, knowledge and onboarding",
    question:
      "How might one shared entry point support different roles without becoming another overwhelming collection of links?",
    role: ["UX Research & Information Architecture Consultant"],
    focus: [
      "UX Research",
      "Information Architecture",
      "Prototyping",
      "Usability Testing",
      "Onboarding",
    ],
    engagement: "Ongoing engagement at TechBBQ",
    overview:
      "Over about ten weeks at TechBBQ, Scandinavia's largest startup and tech event, I researched how staff find their tools and knowledge, tested three information architectures, and designed a high-fidelity Tool Hub prototype.",
    problem:
      "Staff work across many tools that don't talk to each other, with no single place to start the day, find a tool or look something up again.",
    solution:
      "A hub with four sections, each answering one question, in an Employee and a Volunteer/intern view.",
    results: [
      "Average SUS of 86.9 across four employees, against an industry average of 68",
      "Three IA hypotheses and four rounds of testing behind the final structure",
      "Twelve iterations, each traced to a specific finding",
    ],
    image: "/images/techbbq/01-home.jpg",
    cover: "/images/techbbq/01-home.jpg",
    coverDevice: "laptop",
    process: [],
    tools: ["Figma", "FigJam", "Figma Make", "Useberry", "Claude"],
  },
};

export const projectList = Object.values(projects);

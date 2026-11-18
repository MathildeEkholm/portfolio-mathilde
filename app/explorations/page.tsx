import Link from "next/link";
import SiteHeader from "../components/SiteHeader";
import { Arrow } from "./parts";

const concepts = [
  {
    href: "/explorations/editorial",
    number: "01",
    name: "Experimental Editorial",
    idea: "Type as the hero. Oversized headlines, captions and pull-quotes, with the work cut into the page like a magazine spread.",
  },
  {
    href: "/explorations/playground",
    number: "02",
    name: "Digital Playground",
    idea: "The products as the hero. Floating, layered interfaces in depth that respond to the pointer, with a stage that transforms between projects.",
  },
  {
    href: "/explorations/bold",
    number: "03",
    name: "Bold & Unconventional",
    idea: "The grid as the hero. Giant numerals, exposed structure and metadata set like an index, in full-bleed project colour.",
  },
  {
    href: "/explorations/curated",
    number: "04",
    name: "Creative but Controlled",
    idea: "Editorial at its core, with layered screens in depth, research set as an index of figures, and motion only where it earns its place.",
  },
];

export default function Explorations() {
  return (
    <main className="flex min-h-screen flex-col">
      <SiteHeader />
      <section className="flex-1 bg-surface pt-36 pb-32 sm:pt-44">
        <div className="mx-auto max-w-5xl px-5 sm:px-8">
          <p className="text-sm font-medium tracking-[0.09em] text-brand-soft uppercase">
            Selected work · explorations
          </p>
          <h1 className="mt-4 text-4xl font-bold tracking-[-0.02em] text-brand sm:text-5xl">
            Four directions
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-ink-muted">
            The same two projects, TechBBQ Tool Hub and GreenMobility, composed
            four different ways. Local previews for comparison only.
          </p>

          <ol className="mt-14 divide-y divide-line-soft border-y border-line-soft">
            {concepts.map((concept) => (
              <li key={concept.href}>
                <Link
                  href={concept.href}
                  className="group grid grid-cols-[3rem_1fr_auto] items-baseline gap-4 py-8 sm:grid-cols-[5rem_1fr_auto] sm:gap-8"
                >
                  <span className="text-sm font-medium tabular-nums text-brand-soft">
                    {concept.number}
                  </span>
                  <span>
                    <span className="block text-2xl font-semibold tracking-[-0.01em] text-brand sm:text-3xl">
                      {concept.name}
                    </span>
                    <span className="mt-2 block max-w-xl text-base leading-relaxed text-ink-subtle">
                      {concept.idea}
                    </span>
                  </span>
                  <Arrow
                    size={20}
                    className="text-brand transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none"
                  />
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </main>
  );
}

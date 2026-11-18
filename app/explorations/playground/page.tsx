import Link from "next/link";
import SiteHeader from "../../components/SiteHeader";
import { projects } from "../../projects/data";
import { Arrow } from "../parts";
import Playground from "./Playground";

export const metadata = { title: "Concept 2 · Digital Playground" };

const techbbq = projects["5"];
const greenmobility = projects["4"];

export default function PlaygroundConcept() {
  return (
    <main className="flex min-h-screen flex-col">
      <SiteHeader />

      <section className="overflow-hidden bg-surface-muted pt-32 pb-40 sm:pt-40">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <p className="text-sm font-medium tracking-[0.09em] text-brand-soft uppercase">
            Selected work
          </p>

          <div className="mt-8">
            <Playground
              projects={[
                {
                  id: techbbq.id,
                  title: techbbq.title,
                  tagline: techbbq.tagline,
                  description: techbbq.description,
                  meta: `${techbbq.engagement} · ${techbbq.year}`,
                },
                {
                  id: greenmobility.id,
                  title: greenmobility.title,
                  tagline: greenmobility.tagline,
                  description: greenmobility.description,
                  meta: `${greenmobility.engagement} · ${greenmobility.year}`,
                },
              ]}
            />
          </div>

          <Link
            href="/projects"
            className="group mx-auto mt-24 flex w-fit items-center gap-4 rounded-full bg-surface py-2 pr-2 pl-7 text-lg font-semibold text-brand shadow-[0_18px_40px_-24px_rgba(0,0,0,0.35)] ring-1 ring-line-soft transition-transform duration-300 hover:-translate-y-0.5 motion-reduce:transition-none"
          >
            Explore all projects
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-brand text-surface transition-transform duration-300 group-hover:rotate-[-45deg] motion-reduce:transition-none">
              <Arrow size={16} />
            </span>
          </Link>
        </div>
      </section>
    </main>
  );
}

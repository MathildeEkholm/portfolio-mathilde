"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const concepts = [
  { href: "/explorations/editorial", label: "1 Editorial" },
  { href: "/explorations/playground", label: "2 Playground" },
  { href: "/explorations/bold", label: "3 Bold" },
  { href: "/explorations/curated", label: "4 Curated" },
  { href: "/", label: "Current" },
];

// Floating pill for jumping between concepts while comparing them. Exploration
// tooling only, never part of a chosen design.
export default function ConceptSwitcher() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Design concepts"
      className="fixed inset-x-0 bottom-4 z-50 flex justify-center px-4 print:hidden"
    >
      <ul className="flex max-w-full gap-1 overflow-x-auto rounded-full bg-nav-glass p-1.5 shadow-lg shadow-black/10 ring-1 ring-line backdrop-blur-xl">
        {concepts.map((concept) => {
          const active = pathname === concept.href;
          return (
            <li key={concept.href} className="shrink-0">
              <Link
                href={concept.href}
                aria-current={active ? "page" : undefined}
                className={`block rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors duration-200 sm:text-sm ${
                  active
                    ? "bg-brand text-surface"
                    : "text-brand hover:bg-brand-muted/60"
                }`}
              >
                {concept.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

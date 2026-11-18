import type { Metadata } from "next";
import ConceptSwitcher from "./ConceptSwitcher";

// Work-in-progress design concepts: kept out of search results in case this
// branch is ever deployed before the explorations are removed.
export const metadata: Metadata = {
  title: "Selected Work explorations — Mathilde Ekholm",
  robots: { index: false, follow: false },
};

export default function ExplorationsLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
      {children}
      <ConceptSwitcher />
    </>
  );
}

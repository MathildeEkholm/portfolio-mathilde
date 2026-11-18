import SiteHeader from "../../components/SiteHeader";
import SelectedWork from "../../components/SelectedWork";

export const metadata = { title: "Concept 4 · Creative but Controlled" };

// The chosen direction now lives on the homepage; this preview renders the
// same component, so the two can never drift apart.
export default function Curated() {
  return (
    <main className="flex min-h-screen flex-col">
      <SiteHeader />
      <SelectedWork className="pt-32 sm:pt-40" />
    </main>
  );
}

"use client";

import { useState } from "react";
import DocumentModal from "../components/DocumentModal";
import { Arrow } from "../components/ProjectMedia";
import Quote from "./Quote";

const excerpt =
  "Mathilde is well-organised and keeps a clear overview of her responsibilities. She communicates clearly, is a pleasure to work with and brings genuine enthusiasm to everything she takes on. She has a feel for visual and graphic work, and her contributions have aligned the visual consistency of our digital presence.";

// The EMBACO recommendation: the shared Quote, plus the full (redacted)
// letter one click away. Credited by role only, as on the letter.
export default function Recommendation() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Quote text={excerpt} who="Brand & Marketing Manager" where="EMBACO Global A/S">
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="group inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-sm text-sm font-semibold text-ink-strong focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
        >
          <span className="underline decoration-brand decoration-2 underline-offset-[6px]">
            Read the full letter
          </span>
          <Arrow className="text-brand transition-transform duration-300 group-hover:translate-x-1 group-focus-visible:translate-x-1 motion-reduce:transition-none" />
        </button>
      </Quote>

      {open && (
        <DocumentModal
          imageSrc="/documents/recommendation-mathilde-embaco.png"
          imageWidth={1696}
          imageHeight={2400}
          pdfSrc="/documents/recommendation-mathilde-embaco.pdf"
          alt="Letter of recommendation for Mathilde Ekholm from the Brand & Marketing Manager at EMBACO Global A/S"
          onClose={() => setOpen(false)}
        />
      )}
    </>
  );
}

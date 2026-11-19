"use client";

import { useEffect, useRef, useState } from "react";
import { channels } from "../contact-info";

// The contact channels set as an editorial list: label, value as a real link,
// fine rules between rows. Unlike the overlay this replaces, clicking a value
// always does what the link says (open mail, call, open LinkedIn); copying is
// a separate, explicit button, so neither action hijacks the other.
export default function ContactChannels() {
  const [copied, setCopied] = useState<string | null>(null);
  const reset = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => () => clearTimeout(reset.current), []);

  const copy = async (label: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      return;
    }
    setCopied(label);
    clearTimeout(reset.current);
    reset.current = setTimeout(() => setCopied(null), 1600);
  };

  // email first: it is the main way in
  const ordered = [...channels].sort((a, b) =>
    a.label === "Email" ? -1 : b.label === "Email" ? 1 : 0,
  );

  return (
    <>
      <dl className="divide-y divide-line border-y border-line">
        {ordered.map((channel) => (
          <div key={channel.label} className="grid grid-cols-[5.5rem_1fr_auto] items-center gap-3 py-3.5">
            <dt className="text-xs font-medium tracking-[0.14em] text-ink-subtle uppercase">
              {channel.label}
            </dt>
            <dd className="min-w-0">
              <a
                href={channel.href}
                {...(channel.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="block truncate rounded-sm text-[0.95rem] font-medium text-ink-strong underline decoration-transparent decoration-2 underline-offset-[5px] transition-colors duration-200 hover:decoration-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
              >
                {channel.value}
                {channel.external && <span className="sr-only"> (opens in a new tab)</span>}
              </a>
            </dd>
            <dd>
              {channel.copy ? (
                <button
                  type="button"
                  onClick={() => copy(channel.label, channel.copy!)}
                  className="cursor-pointer rounded-sm px-1 py-1 text-xs font-medium text-ink-subtle transition-colors duration-200 hover:text-brand focus-visible:outline-2 focus-visible:outline-brand"
                  aria-label={`Copy ${channel.label.toLowerCase()}`}
                >
                  {copied === channel.label ? "Copied" : "Copy"}
                </button>
              ) : (
                <span aria-hidden className="px-1 text-xs text-ink-subtle">
                  ↗
                </span>
              )}
            </dd>
          </div>
        ))}
        <div className="grid grid-cols-[5.5rem_1fr_auto] items-center gap-3 py-3.5">
          <dt className="text-xs font-medium tracking-[0.14em] text-ink-subtle uppercase">
            Based in
          </dt>
          <dd className="text-[0.95rem] font-medium text-ink-strong">Copenhagen, Denmark</dd>
          <dd />
        </div>
      </dl>
      <span aria-live="polite" className="sr-only">
        {copied ? `${copied} copied to clipboard` : ""}
      </span>
    </>
  );
}

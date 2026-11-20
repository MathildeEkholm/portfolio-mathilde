// One recommendation, set editorially. Both quotes on the Approach page use
// this, so they share size, type and attribution and read as two equal
// perspectives rather than a lead quote and a footnote.
export default function Quote({
  text,
  who,
  where,
  children,
}: {
  text: string;
  /* the first, bold line of the attribution */
  who: string;
  /* the second line: role and organisation */
  where: string;
  /* anything that belongs under the attribution, such as a letter link */
  children?: React.ReactNode;
}) {
  return (
    <figure className="flex h-full flex-col">
      {/* An understated pull quote: Inter's true italic in the brand teal,
          regular weight, 15px (down from 18) at a 1.6 line height. Plain
          typographic quote marks replace the oversized decorative one. */}
      <blockquote className="text-[0.9375rem] leading-[1.6] font-normal text-brand italic">
        <p>&ldquo;{text}&rdquo;</p>
      </blockquote>
      {/* pinned to the bottom, so both attributions line up across columns */}
      <figcaption className="mt-auto pt-6">
        <span className="flex items-start gap-3">
          <span aria-hidden className="mt-2.5 h-px w-[30px] shrink-0 bg-brand" />
          <span>
            <span className="block text-sm font-semibold text-ink-strong">{who}</span>
            <span className="mt-0.5 block text-[0.8rem] text-ink-subtle">{where}</span>
          </span>
        </span>
        {/* present even when empty on desktop, so side-by-side attributions
            line up whether or not a quote has a link; stacked on phones,
            an empty one is simply hidden */}
        <div className="mt-3 ml-[42px] empty:hidden md:min-h-11 md:empty:block">{children}</div>
      </figcaption>
    </figure>
  );
}

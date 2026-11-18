"use client";

import { useEffect, useRef } from "react";

const prefersMotion = () =>
  !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Lifts content gently into place the first time it scrolls into view.
 *
 * Content renders fully visible on the server and stays visible if scripts
 * fail, motion is reduced, or the element is already on screen at load. Only
 * elements still below the fold are hidden, and only once the observer that
 * will reveal them is in place. No state, so no re-renders.
 */
export function Reveal({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  /* ms, for staggering siblings */
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window) || !prefersMotion()) return;
    if (el.getBoundingClientRect().top < window.innerHeight * 0.92) return;

    el.dataset.reveal = "hidden";
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        el.dataset.reveal = "shown";
        observer.disconnect();
      },
      { rootMargin: "0px 0px -12% 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-[opacity,translate] duration-[900ms] ease-[cubic-bezier(0.2,0.7,0.2,1)] data-[reveal=hidden]:translate-y-8 data-[reveal=hidden]:opacity-0 ${className}`}
    >
      {children}
    </div>
  );
}

/**
 * Drifts its content vertically as the page scrolls, so layered mockups sit at
 * slightly different depths. `speed` is a small fraction: positive moves with
 * the scroll, negative against it. Desktop only and off for reduced motion.
 *
 * The outer element is measured and the inner one moved, so the measurement
 * never includes the offset it produces.
 */
export function Parallax({
  children,
  speed,
  className = "",
}: {
  children: React.ReactNode;
  speed: number;
  className?: string;
}) {
  const outer = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const o = outer.current;
    const i = inner.current;
    if (!o || !i) return;
    if (!window.matchMedia("(min-width: 768px)").matches || !prefersMotion()) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      const rect = o.getBoundingClientRect();
      const fromCentre = rect.top + rect.height / 2 - window.innerHeight / 2;
      i.style.transform = `translate3d(0, ${(fromCentre * speed).toFixed(1)}px, 0)`;
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [speed]);

  return (
    <div ref={outer} className={className}>
      <div ref={inner} className="will-change-transform">
        {children}
      </div>
    </div>
  );
}

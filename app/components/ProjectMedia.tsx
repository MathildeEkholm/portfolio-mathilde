import Image from "next/image";

// Device frames, the arrow icon and the real project screens, shared by the
// homepage's Selected Work and the Projects page.

/* the phone frame and layered shadow, sized for phones around 140–220px wide */
export function Phone({
  src,
  alt,
  className = "",
  sizes = "220px",
}: {
  src: string;
  alt: string;
  className?: string;
  sizes?: string;
}) {
  return (
    <div
      className={`rounded-[2.4rem] bg-[#1c1c1e] p-[7px] shadow-[0_2px_4px_rgba(0,0,0,0.06),0_14px_28px_-10px_rgba(0,0,0,0.22),0_40px_70px_-30px_rgba(0,0,0,0.4)] dark:ring-1 dark:ring-white/10 ${className}`}
    >
      <div className="relative aspect-[804/1748] overflow-hidden rounded-[2rem] bg-white">
        <Image src={src} alt={alt} fill sizes={sizes} className="object-cover object-top" />
      </div>
    </div>
  );
}

/* a desktop screenshot at its true 16:10 proportions */
export function Screen({
  src,
  alt,
  className = "",
  sizes = "(min-width: 1024px) 720px, 100vw",
  priority,
}: {
  src: string;
  alt: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
}) {
  return (
    <div
      className={`overflow-hidden rounded-xl shadow-[0_2px_4px_rgba(0,0,0,0.05),0_24px_48px_-24px_rgba(0,0,0,0.35)] ring-1 ring-black/5 dark:ring-white/10 ${className}`}
    >
      <Image
        src={src}
        alt={alt}
        width={2880}
        height={1800}
        sizes={sizes}
        priority={priority}
        className="h-auto w-full"
      />
    </div>
  );
}

export function Arrow({ className = "", size = 14 }: { className?: string; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M2.5 8h11M9 3.5 13.5 8 9 12.5" />
    </svg>
  );
}

/* the real screens, with alt text written once */
export const techbbqScreens = {
  home: {
    src: "/images/techbbq/01-home.jpg",
    alt: "Tool Hub home, with onboarding and Quick Access to everyday tools",
  },
  tools: {
    src: "/images/techbbq/02-tools.jpg",
    alt: "Tool Hub Tools section, with tools grouped by team",
  },
  handbook: {
    src: "/images/techbbq/03-handbook.jpg",
    alt: "Tool Hub Handbook, with teams, policies and a knowledge base",
  },
  onboarding: {
    src: "/images/techbbq/04-onboarding-transitions.jpg",
    alt: "Tool Hub Onboarding & Transitions section",
  },
};

export const greenmobilityScreens = {
  findCar: {
    src: "/images/greenmobility/01-find-car.png",
    alt: "GreenMobility map before a trip, for finding a car",
  },
  compare: {
    src: "/images/greenmobility/02-compare.png",
    alt: "GreenMobility comparing nearby cars by distance and battery",
  },
  radar: {
    src: "/images/greenmobility/03-radar.png",
    alt: "GreenMobility radar view of cars around the user",
  },
  inTrip: {
    src: "/images/greenmobility/05-in-trip-expanded.png",
    alt: "GreenMobility map during a trip, with status and vehicle information",
  },
  myTrips: {
    src: "/images/greenmobility/06-my-trips.png",
    alt: "GreenMobility list of past trips",
  },
};

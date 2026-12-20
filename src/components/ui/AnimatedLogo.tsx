import clsx from "clsx";

/**
 * The chevron mark assembling itself: the two wings slide in from either side, the keystone
 * drops into place, then a light sweep crosses it. Pure CSS (see .logo-* in globals.css).
 * TODO: swap paths for the client's master logo SVG when supplied.
 */
export function AnimatedLogo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 80" role="img" aria-label="TrioTech Vision" className={clsx("logo-anim overflow-visible", className)}>
      <defs>
        <linearGradient id="logo-sweep" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#fff" stopOpacity="0" />
          <stop offset="0.5" stopColor="#fff" stopOpacity="0.55" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <clipPath id="logo-clip">
          <path d="M0 0h100L50 80z" />
        </clipPath>
      </defs>
      <path className="logo-wing-l" d="M0 0h34l16 30L50 80z" fill="#2bb3a8" />
      <path className="logo-wing-r" d="M100 0H66L50 30v50z" fill="#3d7fb5" />
      <path className="logo-key" d="M34 0h32L50 30z" fill="#1a5d7a" />
      <g clipPath="url(#logo-clip)">
        <rect className="logo-sweep" x="-60" y="0" width="40" height="80" fill="url(#logo-sweep)" />
      </g>
    </svg>
  );
}

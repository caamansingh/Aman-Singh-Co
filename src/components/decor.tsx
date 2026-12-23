import type { ReactNode } from "react";

/** Faint grid and glow behind the dark banners. */
export function HeroBackdrop() {
  return (
    <>
      <div
        aria-hidden
        className="absolute inset-0 bg-[linear-gradient(to_right,rgb(255_255_255/0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgb(255_255_255/0.04)_1px,transparent_1px)] bg-[size:56px_56px] [mask-image:radial-gradient(ellipse_at_top_right,black,transparent_70%)] print:hidden"
      />
      <div
        aria-hidden
        className="absolute inset-0 bg-[radial-gradient(rgb(230_211_168/0.22)_1px,transparent_1.5px)] bg-[size:22px_22px] [mask-image:radial-gradient(ellipse_at_bottom_left,black,transparent_60%)] print:hidden"
      />
      <div aria-hidden className="absolute -top-72 -right-40 h-[44rem] w-[44rem] rounded-full border border-white/10 print:hidden" />
      <div aria-hidden className="absolute -top-56 -right-24 h-[36rem] w-[36rem] rounded-full border border-white/10 print:hidden" />
      <div aria-hidden className="absolute -top-40 right-0 h-[34rem] w-[34rem] rounded-full bg-[#4b66c4]/35 blur-3xl print:hidden" />
      <div aria-hidden className="absolute -bottom-52 -left-24 h-[28rem] w-[28rem] rounded-full bg-[#c9a96a]/20 blur-3xl print:hidden" />
      <div aria-hidden className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#e6d3a8]/60 to-transparent print:hidden" />
    </>
  );
}

const icons: Record<string, ReactNode> = {
  "direct-tax": <path d="M6 3h9l4 4v14H6zM14 3v5h5M9 13h6M9 17h6" />,
  gst: <path d="M7 3h10v18l-2.5-1.5L12 21l-2.5-1.5L7 21zM10 8h4M10 12h4" />,
  audit: (
    <>
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-4-4M8 11l2 2 4-4" />
    </>
  ),
  corporate: <path d="M4 21V5l8-2v18M12 9l8 2v10M3 21h18M7.5 8h1M7.5 12h1M7.5 16h1M15.5 14h1M15.5 17h1" />,
  fema: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18" />
    </>
  ),
  advisory: <path d="M4 20V10M10 20V4M16 20v-7M22 20H2" />,
  gems: <path d="M6 4h12l4 5-10 11L2 9zM2 9h20M9 4 7.5 9 12 20l4.5-11L15 4" />,
  office: (
    <>
      <path d="M12 21s7-6.2 7-11.5a7 7 0 1 0-14 0C5 14.8 12 21 12 21Z" />
      <circle cx="12" cy="9.5" r="2.5" />
    </>
  ),
  email: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m4 7 8 6 8-6" />
    </>
  ),
  phone: <path d="M6 3h3l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v3a3 3 0 0 1-3 3A15 15 0 0 1 3 6a3 3 0 0 1 3-3Z" />,
  linkedin: <path d="M4 4h16v16H4zM8 11v5M8 8v.01M12 16v-5M12 13a2 2 0 0 1 4 0v3" />,
};

export function Svg({ name, size = 22 }: { name: string; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      {icons[name]}
    </svg>
  );
}

/** Icon in a tinted square; inverts when a parent with `group` is hovered. */
export function IconTile({ name }: { name: string }) {
  return (
    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-[#2b3a6e] to-[#455b99] text-[#f1e2bd] shadow-lg shadow-royal/25 transition-transform group-hover:scale-110 motion-reduce:group-hover:scale-100">
      <Svg name={name} />
    </span>
  );
}

export function Check() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden className="mt-1 shrink-0 text-royal">
      <path d="m5 13 4 4L19 7" />
    </svg>
  );
}

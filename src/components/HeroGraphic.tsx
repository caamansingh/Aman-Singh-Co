import Image from "next/image";
import { Svg } from "./decor";

// A diagram of the areas of work around the ICAI CA India logo (shown unaltered, on solid white). Audit and attestation are deliberately absent:
// ICAI guidelines allow those to be shown only when a visitor asks for them.
const nodes = [
  { icon: "direct-tax", label: "Direct Tax", pos: "top-0 left-1/2 -translate-x-1/2" },
  { icon: "gst", label: "GST", pos: "top-[30%] right-0" },
  { icon: "corporate", label: "Corporate Law", pos: "bottom-[6%] right-[8%]" },
  { icon: "fema", label: "FEMA", pos: "bottom-[6%] left-[8%]" },
  { icon: "advisory", label: "Advisory", pos: "top-[30%] left-0" },
];

export default function HeroGraphic() {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[27rem]">
      <svg viewBox="0 0 400 400" className="absolute inset-0 h-full w-full" fill="none" aria-hidden>
        <defs>
          <linearGradient id="gold" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#e6d3a8" />
            <stop offset="1" stopColor="#9c8a6e" />
          </linearGradient>
        </defs>
        <circle cx="200" cy="200" r="160" stroke="url(#gold)" strokeOpacity="0.35" />
        <circle cx="200" cy="200" r="112" stroke="url(#gold)" strokeOpacity="0.5" strokeDasharray="3 7" className="spin-slow" />
        <circle cx="200" cy="200" r="64" stroke="url(#gold)" strokeOpacity="0.7" />
        <path d="M200 200V40M200 200l152-50M200 200l94 130M200 200l-94 130M200 200 48 150" stroke="url(#gold)" strokeOpacity="0.3" />
      </svg>
      <div className="absolute top-1/2 left-1/2 grid h-32 w-32 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white shadow-[0_0_60px_-10px_rgb(230_211_168/0.6)]">
        <Image src="/ca-india-logo.png" alt="CA India" width={1081} height={804} className="h-auto w-[5.5rem]" />
      </div>
      <ul>
        {nodes.map((n, i) => (
          <li key={n.label} className={`absolute ${n.pos}`}>
            <span
              className="float flex items-center gap-2.5 rounded-full border border-white/15 bg-white/10 py-2 pr-4 pl-2 text-sm font-medium whitespace-nowrap text-white shadow-lg shadow-black/20 backdrop-blur-md"
              style={{ animationDelay: `${i * -1.3}s` }}
            >
              <span className="grid h-8 w-8 place-items-center rounded-full bg-gradient-to-br from-[#e6d3a8] to-[#9c8a6e] text-[#141a2e]">
                <Svg name={n.icon} size={16} />
              </span>
              {n.label}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

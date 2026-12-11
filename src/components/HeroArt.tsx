import { Svg } from "./decor";

// Decorative artwork for the inner-page banners: the page's icon inside rings, with smaller icons around it.
const satellites = [
  { icon: "direct-tax", pos: "top-3 left-8" },
  { icon: "gst", pos: "top-10 right-0" },
  { icon: "advisory", pos: "bottom-6 left-0" },
  { icon: "corporate", pos: "bottom-2 right-10" },
];

export default function HeroArt({ icon }: { icon: string }) {
  return (
    <div aria-hidden className="relative h-64 w-64 lg:h-72 lg:w-72 print:hidden">
      <span className="absolute inset-0 rounded-full border border-champagne/25" />
      <span className="spin-slow absolute inset-7 rounded-full border border-dashed border-champagne/40" />
      <span className="absolute inset-14 rounded-full border border-champagne/50 bg-white/5" />
      <span className="absolute inset-[5.25rem] grid place-items-center rounded-full bg-gradient-to-br from-[#f0e0b8] to-[#b89a5e] text-[#141a2e] shadow-[0_0_60px_-8px_rgb(230_211_168/0.6)]">
        <Svg name={icon} size={44} />
      </span>
      {satellites.map((s, i) => (
        <span
          key={s.icon}
          className={`float absolute grid h-11 w-11 place-items-center rounded-xl border border-white/20 bg-white/10 text-[#ecdcb4] shadow-lg shadow-black/20 backdrop-blur-md ${s.pos}`}
          style={{ animationDelay: `${i * -1.5}s` }}
        >
          <Svg name={s.icon} size={20} />
        </span>
      ))}
    </div>
  );
}

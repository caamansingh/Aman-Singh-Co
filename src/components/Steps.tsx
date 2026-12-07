import { approach } from "@/lib/content";
import { pad } from "@/components/ui";

/** Four-step engagement process with a connecting line. */
export default function Steps() {
  return (
    <ol className="relative grid gap-8 md:grid-cols-4 md:gap-6">
      <span aria-hidden className="absolute top-6 right-[12.5%] left-[12.5%] hidden h-px bg-line md:block" />
      {approach.map((s, i) => (
        <li key={s.title} className="relative flex gap-5 md:flex-col md:items-center md:gap-0 md:text-center">
          <span className="relative z-10 grid h-12 w-12 shrink-0 place-items-center rounded-full border border-royal bg-white font-serif text-xl font-semibold text-royal">
            {pad(i + 1)}
          </span>
          <div>
            <h3 className="t-card md:mt-5">{s.title}</h3>
            <p className="t-body mt-2">{s.body}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

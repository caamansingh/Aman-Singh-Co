import Link from "next/link";
import type { ReactNode } from "react";
import { Container, Eyebrow } from "@/components/ui";
import type { Source } from "@/content/library";

/** Shared layout for a knowledge-centre article or an insight. */
export default function Article({
  back,
  eyebrow,
  title,
  meta,
  body,
  sources,
}: {
  back: { href: string; label: string };
  eyebrow: string;
  title: string;
  meta: ReactNode;
  body: string[];
  sources?: Source[];
}) {
  return (
    <article>
      <Container className="max-w-4xl py-14 sm:py-20">
        <Link href={back.href} className="text-sm text-muted hover:text-ink">
          ← {back.label}
        </Link>
        <div className="mt-8 border-b border-line pb-8">
          <Eyebrow>{eyebrow}</Eyebrow>
          <h1 className="font-serif text-4xl leading-tight sm:text-5xl">{title}</h1>
          <div className="mt-5 text-sm text-muted">{meta}</div>
        </div>
        <div className="mt-10 space-y-5 text-lg leading-relaxed">
          {body.map((p, i) =>
            p.startsWith("## ") ? (
              <h2 key={i} className="pt-4 font-serif text-3xl">
                {p.slice(3)}
              </h2>
            ) : (
              <p key={i}>{p}</p>
            ),
          )}
        </div>
        {sources && sources.length > 0 && (
          <div className="mt-12 border-t border-ink pt-6">
            <p className="text-xs font-medium tracking-[0.18em] text-ink uppercase">Official sources</p>
            <ul className="mt-3 space-y-2">
              {sources.map((s) => (
                <li key={s.url}>
                  <a href={s.url} target="_blank" rel="noopener noreferrer" className="text-ink underline">
                    {s.label} ↗
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
        <p className="mt-12 text-xs leading-relaxed text-muted">
          Articles are for general educational purposes. Statutory provisions, official guidance and professional
          opinions are labelled separately. Always refer to the linked official source; provisions may have been
          amended after the last-updated date.
        </p>
      </Container>
    </article>
  );
}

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
        <Link href={back.href} className="t-meta hover:text-ink">
          ← {back.label}
        </Link>
        <div className="mt-8 border-b border-line pb-8">
          <Eyebrow>{eyebrow}</Eyebrow>
          <h1 className="t-page">{title}</h1>
          <div className="t-meta mt-5">{meta}</div>
        </div>
        <div className="t-lead mt-10 space-y-5">
          {body.map((p, i) =>
            p.startsWith("## ") ? (
              <h2 key={i} className="t-sub pt-4">
                {p.slice(3)}
              </h2>
            ) : (
              <p key={i}>{p}</p>
            ),
          )}
        </div>
        {sources && sources.length > 0 && (
          <div className="mt-12 border-t border-ink pt-6">
            <p className="t-label text-ink">Official sources</p>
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
        <p className="t-fine mt-12">
          Articles are for general educational purposes. Statutory provisions, official guidance and professional
          opinions are labelled separately. Always refer to the linked official source; provisions may have been
          amended after the last-updated date.
        </p>
      </Container>
    </article>
  );
}

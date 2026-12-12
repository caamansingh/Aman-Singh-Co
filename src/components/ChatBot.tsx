"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent } from "react";
import EnquiryForm from "@/components/EnquiryForm";
import { botReply, TOPICS, whatsappLink, type BotItem, type BotReply } from "@/lib/bot";
import { firm } from "@/lib/content";

type Message = BotReply & { id: number; from: "bot" | "you"; whatsapp?: string };

const greeting: Message = {
  id: 0,
  from: "bot",
  text: `Hello. I am the website help assistant of ${firm.name}. I answer from this website's information and do not give tax advice.`,
};

/** A date, contact detail or list entry inside a reply. */
function Item({ item, onNavigate }: { item: BotItem; onNavigate: () => void }) {
  const body = (
    <>
      {item.date ? (
        <span className="grid h-11 w-11 shrink-0 place-content-center rounded-lg bg-royal text-center leading-none text-white">
          <span className="text-base font-semibold">{item.date.day}</span>
          <span className="mt-0.5 text-[10px] tracking-wider uppercase">{item.date.month}</span>
        </span>
      ) : (
        !item.label && <span aria-hidden className="mt-[0.45rem] h-1.5 w-1.5 shrink-0 self-start rounded-full bg-royal" />
      )}
      <span className="min-w-0 flex-1">
        {item.label && <span className="block text-[11px] font-semibold tracking-wider text-muted uppercase">{item.label}</span>}
        <span className="block break-words">{item.title}</span>
        {item.detail && <span className="mt-0.5 block text-xs font-medium text-royal">{item.detail}</span>}
      </span>
    </>
  );
  const row = "flex w-full items-center gap-3 px-3 py-2.5 text-left";
  if (!item.href) return <li className={row}>{body}</li>;
  return (
    <li>
      <Link href={item.href} onClick={onNavigate} className={`${row} hover:bg-haze`}>
        {body}
      </Link>
    </li>
  );
}

/** Guided help bot in the bottom-right corner. */
export default function ChatBot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([greeting]);
  const [text, setText] = useState("");
  const [form, setForm] = useState(false);
  const end = useRef<HTMLDivElement>(null);
  const asked = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;
    input.current?.focus();
    const close = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", close);
    return () => document.removeEventListener("keydown", close);
  }, [open]);

  // Show a new answer from its question down, so long replies are read from the top.
  useEffect(() => {
    if (form) end.current?.scrollIntoView({ block: "nearest" });
    else asked.current?.scrollIntoView({ block: "start" });
  }, [messages, form, open]);

  function ask(question: string) {
    const q = question.trim();
    if (!q) return;
    const reply = botReply(q, new Date());
    // Typed questions (not the topic buttons) can be taken to WhatsApp. Ones the bot cannot answer, or that
    // are about the visitor's own case, open it at once.
    const custom = reply.unanswered || /\b(i|my|me|we|our|us)\b/i.test(q);
    const whatsapp = TOPICS.includes(q) || reply.smallTalk ? "" : whatsappLink(q);
    if (whatsapp && custom) window.open(whatsapp, "_blank", "noopener,noreferrer");
    setMessages((m) => [...m, { id: m.length, from: "you", text: q }, { ...reply, whatsapp, id: m.length + 1, from: "bot" }]);
    setForm(Boolean(reply.enquiry) && q === "Send an enquiry");
    setText("");
  }

  const submit = (e: FormEvent) => {
    e.preventDefault();
    ask(text);
  };

  return (
    <div className="print:hidden">
      {open && (
        <section
          id="help-bot"
          role="dialog"
          aria-label="Website help assistant"
          className="fixed right-3 bottom-24 z-50 flex h-[min(36rem,calc(100dvh-8rem))] w-[min(24rem,calc(100vw-1.5rem))] flex-col overflow-hidden rounded-3xl border border-line bg-white shadow-2xl"
        >
          <header className="on-dark flex items-center justify-between bg-gradient-to-r from-[#101629] to-[#2a3763] px-5 py-3.5">
            <p className="font-serif text-lg font-semibold text-white">Help assistant</p>
            <button type="button" aria-label="Close chat" onClick={() => setOpen(false)} className="rounded-full p-1.5 text-mist hover:text-white">
              ✕
            </button>
          </header>
          <div data-lenis-prevent className="min-h-0 flex-1 space-y-3 overflow-y-auto overscroll-contain p-4" aria-live="polite">
            {messages.map((m, i) =>
              m.from === "you" ? (
                <div key={m.id} ref={i === messages.length - 2 ? asked : undefined} className="flex scroll-mt-4 justify-end">
                  <p className="max-w-[85%] rounded-2xl rounded-br-md bg-royal px-4 py-2.5 text-sm leading-relaxed text-white">{m.text}</p>
                </div>
              ) : (
                <div key={m.id} className="space-y-2 text-sm leading-relaxed text-ink">
                  <div className={`overflow-hidden rounded-2xl rounded-bl-md bg-haze ${m.items ? "w-full" : "w-fit max-w-[92%]"}`}>
                    <p className={`px-4 py-2.5 ${m.items ? "font-semibold" : ""}`}>{m.text}</p>
                    {m.items && (
                      <ul className="mx-1.5 mb-1.5 divide-y divide-line overflow-hidden rounded-xl bg-white">
                        {m.items.map((item) => (
                          <Item key={`${item.title}-${item.date?.day ?? ""}`} item={item} onNavigate={() => setOpen(false)} />
                        ))}
                      </ul>
                    )}
                    {m.note && <p className="px-4 pt-1 pb-3 text-xs text-muted">{m.note}</p>}
                  </div>
                  {(m.whatsapp || m.links || (m.enquiry && !form)) && (
                    <div className="flex flex-wrap gap-1.5">
                      {m.whatsapp && (
                        <a href={m.whatsapp} target="_blank" rel="noopener noreferrer" className="rounded-full bg-[#128c4a] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#0f7a40]">
                          Send on WhatsApp
                        </a>
                      )}
                      {m.links?.map((l) => (
                        <Link key={l.href} href={l.href} onClick={() => setOpen(false)} className="rounded-full border border-royal px-3 py-1.5 text-xs font-semibold text-royal transition-colors hover:bg-royal hover:text-white">
                          {l.label} <span aria-hidden>→</span>
                        </Link>
                      ))}
                      {m.enquiry && !form && (
                        <button type="button" onClick={() => setForm(true)} className="rounded-full bg-royal px-3 py-1.5 text-xs font-semibold text-white hover:bg-royal-dark">
                          Open the enquiry form
                        </button>
                      )}
                    </div>
                  )}
                </div>
              ),
            )}
            {form && (
              <div className="rounded-2xl border border-line p-4">
                <EnquiryForm compact />
              </div>
            )}
            <div ref={end} />
          </div>
          <div className="border-t border-line p-3">
            <div className="mb-2 flex flex-wrap gap-1.5">
              {TOPICS.map((t) => (
                <button key={t} type="button" onClick={() => ask(t)} className="rounded-full border border-line px-3 py-1 text-xs font-medium text-ink hover:border-royal hover:text-royal">
                  {t}
                </button>
              ))}
            </div>
            <form onSubmit={submit} className="flex gap-2">
              <input ref={input} className="field" value={text} onChange={(e) => setText(e.target.value)} maxLength={200} placeholder="Type your question" aria-label="Your question" />
              <button type="submit" className="rounded-md bg-royal px-4 text-sm font-semibold text-white hover:bg-royal-dark">
                Send
              </button>
            </form>
          </div>
        </section>
      )}
      <button
        type="button"
        aria-expanded={open}
        aria-controls="help-bot"
        aria-label={open ? "Close help assistant" : "Open help assistant"}
        onClick={() => setOpen((v) => !v)}
        className="fixed right-5 bottom-5 z-50 grid h-14 w-14 place-items-center rounded-full bg-gradient-to-br from-[#1b2340] to-[#2a3763] text-[#ecdcb4] shadow-lg ring-1 ring-[#e6d3a8]/60 hover:brightness-125"
      >
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <path d="M21 12a8 8 0 0 1-11.6 7.1L4 20.5l1.4-4.9A8 8 0 1 1 21 12Z" />
          <path d="M8.5 12h.01M12 12h.01M15.5 12h.01" />
        </svg>
      </button>
    </div>
  );
}

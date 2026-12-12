"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent } from "react";
import EnquiryForm from "@/components/EnquiryForm";
import { botReply, TOPICS, type BotReply } from "@/lib/bot";
import { firm } from "@/lib/content";

type Message = BotReply & { id: number; from: "bot" | "you" };

const greeting: Message = {
  id: 0,
  from: "bot",
  text: `Hello. I am the website help assistant of ${firm.name}. I answer from this website's information and do not give tax advice.`,
};

/** Guided help bot in the bottom-right corner. */
export default function ChatBot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([greeting]);
  const [text, setText] = useState("");
  const [form, setForm] = useState(false);
  const end = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;
    input.current?.focus();
    const close = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", close);
    return () => document.removeEventListener("keydown", close);
  }, [open]);

  useEffect(() => {
    end.current?.scrollIntoView({ block: "nearest" });
  }, [messages, form]);

  function ask(question: string) {
    const q = question.trim();
    if (!q) return;
    const reply = botReply(q, new Date());
    setMessages((m) => [...m, { id: m.length, from: "you", text: q }, { ...reply, id: m.length + 1, from: "bot" }]);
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
          className="fixed right-3 bottom-24 z-50 flex h-[min(34rem,calc(100dvh-8rem))] w-[min(24rem,calc(100vw-1.5rem))] flex-col overflow-hidden rounded-3xl border border-line bg-white shadow-2xl"
        >
          <header className="on-dark flex items-center justify-between bg-gradient-to-r from-[#101629] to-[#2a3763] px-5 py-3.5">
            <p className="font-serif text-lg font-semibold text-white">Help assistant</p>
            <button type="button" aria-label="Close chat" onClick={() => setOpen(false)} className="rounded-full p-1.5 text-mist hover:text-white">
              ✕
            </button>
          </header>
          <div data-lenis-prevent className="min-h-0 flex-1 space-y-3 overflow-y-auto overscroll-contain p-4" aria-live="polite">
            {messages.map((m) => (
              <div key={m.id} className={m.from === "you" ? "flex justify-end" : ""}>
                <div
                  className={`max-w-[88%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed whitespace-pre-line ${
                    m.from === "you" ? "bg-royal text-white" : "bg-haze text-ink"
                  }`}
                >
                  {m.text}
                  {m.links?.map((l) => (
                    <Link key={l.href} href={l.href} onClick={() => setOpen(false)} className="mt-1.5 block font-semibold text-royal underline">
                      {l.label}
                    </Link>
                  ))}
                  {m.enquiry && !form && (
                    <button type="button" onClick={() => setForm(true)} className="mt-2 block font-semibold text-royal underline">
                      Open the enquiry form
                    </button>
                  )}
                </div>
              </div>
            ))}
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

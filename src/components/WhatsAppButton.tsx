import { firm } from "@/lib/content";

/** Floating WhatsApp enquiry link. Hidden while `firm.whatsapp` is empty. */
export default function WhatsAppButton() {
  if (!firm.whatsapp) return null;
  const text = encodeURIComponent(`Hello ${firm.name}, I would like to enquire about your services.`);
  return (
    <a
      href={`https://wa.me/${firm.whatsapp}?text=${text}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Enquire on WhatsApp"
      className="whatsapp-in group fixed bottom-5 left-5 z-50 grid h-14 w-14 place-items-center rounded-full bg-[#25d366] text-white shadow-lg transition-transform duration-200 hover:scale-110 hover:bg-[#1ebe5b] print:hidden"
    >
      <span aria-hidden className="absolute inset-0 -z-10 rounded-full bg-[#25d366] motion-safe:animate-[whatsapp-ring_2s_ease-out_infinite]" />
      <span className="pointer-events-none absolute left-full ml-3 translate-x-1 rounded-full bg-white px-3 py-1.5 text-sm font-semibold whitespace-nowrap text-ink opacity-0 shadow-lg transition-all group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100">
        Chat on WhatsApp
      </span>
      <svg className="motion-safe:animate-[whatsapp-wiggle_4s_ease-in-out_infinite]" width="28" height="28" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
        <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.8-1.4.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.9 11.9 0 0 0 4.6 4c1.7.7 2.3.8 3.2.7.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.2-.3-.2-.5-.3Z" />
      </svg>
    </a>
  );
}

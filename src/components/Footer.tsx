import Link from "next/link";
import { firm, nav, resources, services } from "@/lib/content";
import { Logo } from "./Header";

export default function Footer() {
  return (
    <footer className="bg-[#0e1830] text-mist print:hidden">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:px-8 md:grid-cols-12">
        <div className="md:col-span-4">
          <Logo light />
          <p className="mt-6 max-w-sm text-sm leading-relaxed text-mist/80">
            {firm.principal}, {firm.principalTitle}. Taxation, compliance and financial advisory for Indian
            businesses, with a specialised practice in gems and jewellery manufacturing.
          </p>
        </div>
        <div className="md:col-span-3">
          <h3 className="mb-4 text-xs tracking-[0.18em] !text-white uppercase">The firm</h3>
          <ul className="space-y-2.5 text-sm">
            {[...nav, ...resources].map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="hover:text-white">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="md:col-span-3">
          <h3 className="mb-4 text-xs tracking-[0.18em] !text-white uppercase">Services</h3>
          <ul className="space-y-2.5 text-sm">
            {services.map((s) => (
              <li key={s.id}>
                <Link href={`/services#${s.id}`} className="hover:text-white">
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="md:col-span-2">
          <h3 className="mb-4 text-xs tracking-[0.18em] !text-white uppercase">Contact</h3>
          <ul className="space-y-2.5 text-sm">
            <li>{firm.address}</li>
            <li>{firm.email}</li>
            <li>{firm.phone}</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-5 py-6 text-xs text-mist/70 sm:flex-row sm:justify-between sm:px-8">
          <p>
            © 2026 {firm.name}. Information on this site is general in nature and is not
            professional advice.
          </p>
          <p className="flex gap-5">
            <Link href="/disclaimer" className="hover:text-white">
              Disclaimer
            </Link>
            <Link href="/privacy" className="hover:text-white">
              Privacy
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}

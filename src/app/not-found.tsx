import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <section className="mx-auto max-w-3xl px-5 py-24 text-center">
      <h1 className="font-serif text-4xl font-semibold">Page not found</h1>
      <p className="mt-4">The page you asked for is not on this website.</p>
      <p className="mt-8">
        <Link href="/" className="font-semibold underline">
          Go to the home page
        </Link>
      </p>
    </section>
  );
}

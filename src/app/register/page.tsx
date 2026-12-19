import type { Metadata } from "next";
import Link from "next/link";
import { Nav } from "@/components/Nav";
import { RegisterForm } from "@/components/RegisterForm";
import { event } from "@/config/event";

export const metadata: Metadata = {
  title: `Register | ${event.edition}`,
  description: `Register for ${event.edition}. Entry fee ${event.currency} ${event.fee.toLocaleString()}.`,
};

export default function RegisterPage() {
  return (
    <main className="min-h-screen bg-cream">
      <Nav />
      <div className="container-x py-14">
        <div className="mx-auto mb-9 max-w-2xl text-center">
          <p className="eyebrow !text-forest">Registration</p>
          <h1 className="mt-3 font-display text-3xl font-semibold text-ink sm:text-4xl">{event.edition}</h1>
          <p className="mt-3 text-[14.5px] leading-relaxed text-ink/65">
            {event.dates} · {event.venue}
          </p>
          <Link href="/" className="mt-3 inline-block text-[13px] font-semibold text-forest hover:underline">
            ← Back to event details
          </Link>
        </div>
        <RegisterForm />
      </div>
    </main>
  );
}

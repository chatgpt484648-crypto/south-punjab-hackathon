import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Nav } from "@/components/Nav";
import { RegisterSection } from "@/components/RegisterSection";
import { event } from "@/config/event";

export const metadata: Metadata = {
  title: `Register | ${event.name}`,
  description: `Register for ${event.name} on ${event.dates} in ${event.city}. Entry fee ${event.currency} ${event.fee.toLocaleString()}.`,
};

export default function RegisterPage() {
  return (
    <main className="min-h-screen bg-stage">
      <div className="relative border-b border-white/10 bg-stage pt-20">
        <Nav />
        <div className="page-width pb-6 pt-4">
          <Link href="/" className="inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-white/60 hover:text-highlight">
            <ArrowLeft size={14} /> Back to event details
          </Link>
        </div>
      </div>
      <RegisterSection />
    </main>
  );
}

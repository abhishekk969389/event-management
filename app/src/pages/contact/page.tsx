"use client";

import { getContactData } from "../../lib/getData";
import type { ContactVariant } from "../../types/event";
import Banner from "../../ui/banner";
import ContactSection from "../../components/layout/contact/ContactSection";

export default function ContactPage() {
  const data = getContactData() as ContactVariant;

  return (
    <main className="bg-white font-sans text-slate-900">
      <Banner data={data} />
      <ContactSection data={data} />
    </main>
  );
}

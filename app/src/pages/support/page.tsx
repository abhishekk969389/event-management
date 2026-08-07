"use client";

import { getContactData, getFAQData, getSupportData } from "../../lib/getData";
import type { ContactVariant, FAQVariant, SupportVariant } from "../../types/event";
import Banner from "../../ui/banner";
import SupportSection from "../../components/layout/support/SupportSection";

export default function SupportPage() {
  const supportData = getSupportData() as SupportVariant;
  const faqData = getFAQData() as FAQVariant | undefined;
  const contactData = getContactData() as ContactVariant;

  return (
    <main className="min-h-screen font-sans">
      <Banner data={supportData} />
      <SupportSection
        supportData={supportData}
        faqData={faqData}
        contactData={contactData}
      />
    </main>
  );
}

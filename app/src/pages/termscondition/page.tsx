"use client";

import { getTermsConditionData } from "../../lib/getData";
import type { TermsConditionVariant } from "../../types/event";
import Banner from "../../ui/banner";
import TermsConditionSection from "../../components/layout/termscondition/TermsConditionSection";

export default function TermsConditionPage() {
  const data = getTermsConditionData() as TermsConditionVariant;

  if (!data) {
    return (
      <main className="min-h-screen font-sans text-slate-800">
        <section className="mx-auto max-w-7xl px-4 py-20 text-center">
          <h1 className="text-3xl font-bold text-slate-900">
            Terms & Conditions data unavailable
          </h1>
        </section>
      </main>
    );
  }

  return (
    <main className="min-h-screen font-sans">
      <Banner data={data} />
      <TermsConditionSection data={data} />
    </main>
  );
}
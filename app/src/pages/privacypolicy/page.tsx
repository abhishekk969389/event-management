"use client";

import { getPrivacyPolicyData } from "../../lib/getData";
import type { PrivacyPolicyVariant } from "../../types/event";
import Banner from "../../ui/banner";
import PrivacyPolicySection from "../../components/layout/privacypolicy/PrivacyPolicySection";

export default function PrivacyPolicyPage() {
  const data = getPrivacyPolicyData() as PrivacyPolicyVariant;

  return (
    <main className="bg-white font-sans">
      <Banner data={data} />
      <PrivacyPolicySection data={data} />
    </main>
  );
}
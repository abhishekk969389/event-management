"use client";

import AwardPage from "../../components/layout/award/awardsection";
import Banner from "../../ui/banner";

import { getAwardsPageData } from "../../lib/getData";
import type { AwardsPageVariant } from "../../types/event";
import AnimatedStats from "../../components/layout/award/animatedstatus";

export default function Awardpages() {
  const data: AwardsPageVariant = getAwardsPageData();

  return (
    <main className="min-h-screen bg-white font-sans">
      <Banner data={data} />
      <AwardPage data={data} />
      <AnimatedStats stats={data.stats} />
    </main>
  );
} 
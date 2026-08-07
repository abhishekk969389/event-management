"use client";

import { getVisionMissionData } from "../../lib/getData";
import type { VisionMissionVariant } from "../../types/event";
import Banner from "../../ui/banner";
import VisionMissionSection from "../../components/layout/visionandmission/VisionMissionSection";
import CoreBeliefsSection from "../../components/layout/visionandmission/CoreBeliefsSection";

export default function VisionMission() {
    const data: VisionMissionVariant = getVisionMissionData();

    return (
        <main className="min-h-screen bg-white font-sans">
            {/* Hero */}
            <Banner data={data} />

            {/* Vision and Mission */}
            <VisionMissionSection data={data} />

            {/* Core Beliefs */}
            <CoreBeliefsSection data={data} />
        </main>
    );
}

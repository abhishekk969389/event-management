"use client";

import { getCareersData } from "../../lib/getData";
import type { CareersVariant } from "../../types/event";
import Banner from "../../ui/banner";
import CareersSection from "../../components/layout/careers/CareersSection";

export default function CareersPage() {
    const data: CareersVariant = getCareersData();

    return (
        <main className="min-h-screen bg-white font-sans">
            <Banner data={data} />
            <CareersSection data={data} />
        </main>
    );
}

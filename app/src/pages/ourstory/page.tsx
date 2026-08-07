"use client";

import { getOurStoryData } from "../../lib/getData";
import type { OurStoryVariant } from "../../types/event";
import Banner from "../../ui/banner";
import OurStorySection from "../../components/layout/ourstory/OurStorySection";

export default function OurStory() {
    const data: OurStoryVariant = getOurStoryData();

    return (
        <main className="min-h-screen bg-white font-sans">
            {/* Hero */}
            <Banner data={data} />

            {/* Story Content */}
            <OurStorySection data={data} />
        </main>
    );
}


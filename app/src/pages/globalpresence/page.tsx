"use client";

import { getGlobalPresenceData } from "../../lib/getData";
import type { GlobalPresenceVariant } from "../../types/event";
import Banner from "../../ui/banner";
import GlobalPresenceSection from "../../components/layout/globalpresence/GlobalPresenceSection";

export default function GlobalPresencePage() {
    const data: GlobalPresenceVariant = getGlobalPresenceData();

    return (
        <main className="min-h-screen bg-white font-sans">
            <Banner data={data} />
            <GlobalPresenceSection data={data} />
        </main>
    );
}

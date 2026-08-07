"use client";

import { getTeamsData } from "../../lib/getData";
import type { TeamsVariant } from "../../types/event";
import Banner from "../../ui/banner";
import TeamSection from "../../components/layout/teams/TeamSection";

export default function TeamsPage() {
    const data: TeamsVariant = getTeamsData();

    return (
        <main className="min-h-screen bg-white font-sans">
            {/* Hero */}
            <Banner data={data} />

            {/* Team Section */}
            <TeamSection data={data} />
        </main>
    );
}

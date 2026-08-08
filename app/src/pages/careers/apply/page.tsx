"use client";

import React, { Suspense } from "react";
import { getCareersData } from "../../../lib/getData";
import type { CareersVariant } from "../../../types/event";
import ApplySection from "../../../components/layout/careers/ApplySection";
import Banner from "../../../ui/banner";

export default function ApplyPage() {
    const data: CareersVariant = getCareersData();
    const currentJob = data.roles?.[0];
    const bannerData = {
        ...data,
        title: currentJob ? `Apply: ${currentJob.title}` : "Join Our Team",
        subtitle: currentJob ? `${currentJob.department} · ${currentJob.location} (${currentJob.type})` : "Please provide your details to apply.",
        breadcrumb: [
            ...(data.breadcrumb ?? []),
            {
                label: "Apply",
                href: `/src/pages/careers/apply?job=${currentJob?.id ?? ""}`
            }
        ]
    };

    return (
        <main className="min-h-screen font-sans">
            <Banner data={bannerData} />
            <Suspense fallback={
                <div className="min-h-screen flex items-center justify-center font-sans">
                    <div className="text-center">
                        <div className="w-12 h-12 border-4 border-[#d61b58] border-t-transparent rounded-full animate-spin mx-auto"></div>
                        <p className="text-slate-600 font-semibold">Loading application form...</p>
                    </div>
                </div>
            }>
                <ApplySection data={data} />
            </Suspense>
        </main>
    );
}

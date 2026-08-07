"use client";

import * as TablerIcons from "@tabler/icons-react";
import type { SVGProps } from "react";
import type {
    VisionMissionVariant,
    VisionMissionBelief,
} from "../../../types/event";

const renderIcon = (iconName: string | undefined, className: string) => {
    const icons = TablerIcons as unknown as Record<string, React.ComponentType<SVGProps<SVGSVGElement>>>;
    const IconComp = (iconName && icons[iconName]) ?? TablerIcons.IconSparkles;
    const C = IconComp as React.ComponentType<SVGProps<SVGSVGElement>>;
    return <C className={className} />;
};

export default function CoreBeliefsSection({ data }: { data: VisionMissionVariant }) {
    return (
        <>
            {/* Core Beliefs */}
            {data.coreBeliefs && data.coreBeliefs.length > 0 && (
                <section className="bg-white mt-8 md:mt-10 lg:mt-14">
                    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

                        {/* Centered header */}
                        <div className="text-center mb-12">
                            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#d61b58] mb-2">
                                What We Believe
                            </p>
                            <h2 className="text-3xl sm:text-4xl lg:text-4xl font-extrabold text-slate-900">
                                Our Core Beliefs
                            </h2>
                        </div>

                        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                            {data.coreBeliefs.map((belief: VisionMissionBelief, idx: number) => (
                                <div key={idx} className="group relative flex flex-col items-center text-center p-8 rounded-[2rem] border border-[#f4d4e1] bg-[#fff5f8] hover:shadow-xl hover:-translate-y-2 transition-all duration-300">
                                    <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-[#d61b58] text-white shadow-lg shadow-[#d61b58]/30 group-hover:scale-110 transition-transform duration-300">
                                        {renderIcon(belief.icon, "h-7 w-7")}
                                    </div>
                                    <h3 className="text-base font-bold text-slate-900 mb-3">{belief.title}</h3>
                                    <p className="text-sm text-slate-500 leading-6">{belief.description}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
            )}
        </>
    );
}

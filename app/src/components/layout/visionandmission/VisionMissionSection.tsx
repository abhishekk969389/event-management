"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import * as TablerIcons from "@tabler/icons-react";
import type { SVGProps } from "react";
import type {
    VisionMissionVariant,
    VisionMissionPoint,
} from "../../../types/event";

const renderIcon = (iconName: string | undefined, className: string) => {
    const icons = TablerIcons as unknown as Record<string, React.ComponentType<SVGProps<SVGSVGElement>>>;
    const IconComp = (iconName && icons[iconName]) ?? TablerIcons.IconSparkles;
    const C = IconComp as React.ComponentType<SVGProps<SVGSVGElement>>;
    return <C className={className} />;
};

export default function VisionMissionSection({ data }: { data: VisionMissionVariant }) {
    const [isVisible, setIsVisible] = useState(false);
    const sectionRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const el = sectionRef.current;
        if (!el) return;
        const observer = new IntersectionObserver(
            ([entry]) => { if (entry.isIntersecting) { setIsVisible(true); observer.disconnect(); } },
            { threshold: 0.1 }
        );
        observer.observe(el);
        return () => observer.disconnect();
    }, []);

    return (
        <>
            {/* Vision */}
            {data.vision && (
                <section ref={sectionRef} className="bg-white mt-8 md:mt-10 lg:mt-14">
                    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

                        <div className="grid gap-12 lg:grid-cols-2 items-center">
                            {/* Left — content */}
                            <div className={`space-y-6 transition-all duration-1000 ${isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-10"}`}>
                                <p className="text-base sm:text-lg leading-8 text-slate-600 border-l-4 border-[#d61b58] pl-5 italic">
                                    {data.vision.description}
                                </p>
                                <p className="text-sm sm:text-base leading-7 text-slate-500">
                                    {data.vision.detail}
                                </p>
                                {data.vision.points && (
                                    <ul className="space-y-3 pt-2">
                                        {data.vision.points.map((point: VisionMissionPoint, idx: number) => (
                                            <li key={idx} className="flex items-center gap-3">
                                                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#fde8ef] text-[#d61b58]">
                                                    {renderIcon(point.icon, "h-4 w-4")}
                                                </span>
                                                <span className="text-sm text-slate-700 font-medium">{point.text}</span>
                                            </li>
                                        ))}
                                    </ul>
                                )}
                            </div>

                            {/* Right — image */}
                            <div className={`relative h-80 sm:h-[420px] lg:h-[500px] rounded-[2rem] overflow-hidden shadow-xl shadow-[#d61b58]/10 transition-all duration-1000 delay-200 ${isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10"}`}>
                                {data.vision.image && (
                                    <Image src={data.vision.image} alt={data.vision.imageAlt ?? "Vision"} fill className="object-cover hover:scale-105 transition-transform duration-700" sizes="(max-width:1024px) 100vw, 50vw" />
                                )}
                                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                            </div>
                        </div>
                    </div>
                </section>
            )}

            {/* Mission */}
            {data.mission && (
                <section className="bg-[#fff5f8] py-8 md:py-10 lg:py-14 mt-8 md:mt-10 lg:mt-14">
                    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

                        {/* Centered header */}
                        <div className="text-center mb-12">
                            {data.mission.pretitle && (
                                <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#d61b58] mb-2">
                                    {data.mission.pretitle}
                                </p>
                            )}
                            <h2 className="text-3xl sm:text-4xl lg:text-4xl font-extrabold text-slate-900">
                                {data.mission.title}
                            </h2>
                        </div>

                        <div className="grid gap-12 lg:grid-cols-2 items-center">
                            {/* Left — image */}
                            <div className="relative h-80 sm:h-[420px] lg:h-[500px] rounded-[2rem] overflow-hidden shadow-xl shadow-[#d61b58]/10">
                                {data.mission.image && (
                                    <Image src={data.mission.image} alt={data.mission.imageAlt ?? "Mission"} fill className="object-cover hover:scale-105 transition-transform duration-700" sizes="(max-width:1024px) 100vw, 50vw" />
                                )}
                                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                            </div>

                            {/* Right — content */}
                            <div className="space-y-6">
                                <p className="text-base sm:text-lg leading-8 text-slate-600 border-l-4 border-[#d61b58] pl-5 italic">
                                    {data.mission.description}
                                </p>
                                <p className="text-sm sm:text-base leading-7 text-slate-500">
                                    {data.mission.detail}
                                </p>
                                {data.mission.points && (
                                    <ul className="space-y-3 pt-2">
                                        {data.mission.points.map((point: VisionMissionPoint, idx: number) => (
                                            <li key={idx} className="flex items-center gap-3">
                                                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#fde8ef] text-[#d61b58]">
                                                    {renderIcon(point.icon, "h-4 w-4")}
                                                </span>
                                                <span className="text-sm text-slate-700 font-medium">{point.text}</span>
                                            </li>
                                        ))}
                                    </ul>
                                )}
                            </div>
                        </div>
                    </div>
                </section>
            )}
        </>
    );
}

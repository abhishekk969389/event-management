"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import * as TablerIcons from "@tabler/icons-react";
import type { SVGProps } from "react";
import { getVisionMissionData } from "../../src/lib/getData";
import type {
    VisionMissionVariant,
    VisionMissionPoint,
    VisionMissionBelief,
} from "../../src/types/event";
import Link from "next/link";

const renderIcon = (iconName: string | undefined, className: string) => {
    const icons = TablerIcons as unknown as Record<string, React.ComponentType<SVGProps<SVGSVGElement>>>;
    const IconComp = (iconName && icons[iconName]) ?? TablerIcons.IconSparkles;
    const C = IconComp as React.ComponentType<SVGProps<SVGSVGElement>>;
    return <C className={className} />;
};

export default function VisionMission() {
    const data: VisionMissionVariant = getVisionMissionData();
    const [isVisible, setIsVisible] = useState(false);
    const sectionRef = useRef<HTMLDivElement>(null);
    const _dataRec = data as unknown as Record<string, unknown>;
    const heroBackground = (_dataRec['backgroundImage'] as string | undefined) ?? (_dataRec['backgroundimage'] as string | undefined) ?? (_dataRec['heroImage'] as string | undefined) ?? (_dataRec['image'] as string | undefined);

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
        <main className="min-h-screen bg-white font-sans">

            {/* Hero */}
            <section
                className="relative w-full py-22 overflow-hidden"
                style={heroBackground ? { backgroundImage: `url(${heroBackground})`, backgroundSize: 'cover', backgroundPosition: 'center center', backgroundRepeat: 'no-repeat' } : undefined}
            >
                <div className="absolute inset-0 -z-10">
                    <div className="absolute inset-0 bg-black/50" />
                    <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/10 to-[#111111]/10 backdrop-blur-sm" />
                </div>
                <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
                    {data.pretitle && (
                        <p className="text-xs font-semibold uppercase tracking-[0.32em] text-pink-300 sm:text-sm">
                            {data.pretitle}
                        </p>
                    )}
                    <h1 className="mt-4 text-3xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
                        {data.title}
                    </h1>
                    {data.subtitle && (
                        <p className="mt-2  sm:text-xl md:text-2xl text-slate-200 font-medium">{data.subtitle}</p>
                    )}
                    {data.breadcrumb && (
                        <nav aria-label="Breadcrumb" className="mt-4">
                            <ol className="flex items-center justify-center text-sm">
                                {data.breadcrumb.map((item, index) => {
                                    const isLast = index === data.breadcrumb!.length - 1;

                                    return (
                                        <li key={index} className="flex items-center">
                                            {isLast ? (
                                                <span className="font-semibold text-white">
                                                    {item.label}
                                                </span>
                                            ) : (
                                                <Link
                                                    href={item.href ?? "#"}
                                                    className="text-slate-200 hover:text-pink-300 transition"
                                                >
                                                    {item.label}
                                                </Link>
                                            )}

                                            {!isLast && (
                                                <span className="mx-2 text-pink-300">|</span>
                                            )}
                                        </li>
                                    );
                                })}
                            </ol>
                        </nav>
                    )}
                </div>
            </section>


            {/* Vision */}
            {data.vision && (
                <section ref={sectionRef} className="bg-white py-16 lg:py-16">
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
                <section className="bg-[#fff5f8] py-16 lg:py-16">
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


            {/* Core Beliefs */}
            {data.coreBeliefs && data.coreBeliefs.length > 0 && (
                <section className="bg-white pt-16 lg:pt-16">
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

        </main>
    );
}

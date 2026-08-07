"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import * as TablerIcons from "@tabler/icons-react";
import type { SVGProps } from "react";
import type {
    AwardsPageVariant,
    AwardsPageStat,
    AwardsPageItem,
} from "../../../types/event";

const renderIcon = (iconName: string | undefined, className: string) => {
    const icons = TablerIcons as unknown as Record<string, React.ComponentType<SVGProps<SVGSVGElement>>>;
    const IconComp = (iconName && icons[iconName]) ? icons[iconName] : TablerIcons.IconTrophy;
    const C = IconComp as React.ComponentType<SVGProps<SVGSVGElement>>;
    return <C className={className} />;
};



interface AwardPageProps {
  data: AwardsPageVariant;
}


export default function AwardPage({ data }: AwardPageProps) {
   
    const _dataRec = data as unknown as Record<string, unknown>;
    const [counts, setCounts] = useState<number[]>([]);
    const statsRef = useRef<HTMLDivElement>(null);
    const started = useRef(false);
    const [isVisible, setIsVisible] = useState(false);
    const sectionRef = useRef<HTMLDivElement>(null);

    const parsed = (data.stats ?? []).map((s: AwardsPageStat) => {
        const match = (s.value ?? "").match(/^(\d+)(.*)/);
        return { ...s, target: match ? Number(match[1]) : 0, suffix: match ? match[2] : "" };
    });

    useEffect(() => {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setCounts(parsed.map(() => 0));
        const el = statsRef.current;
        if (!el || started.current) return;
        const observer = new IntersectionObserver(([entry]) => {
            if (!entry.isIntersecting) return;
            started.current = true;
            observer.disconnect();
            const duration = 1200;
            const tick = 20;
            const steps = Math.ceil(duration / tick);
            let step = 0;
            const interval = setInterval(() => {
                step++;
                const progress = Math.min(step / steps, 1);
                setCounts(parsed.map(p => Math.round(p.target * progress)));
                if (step >= steps) clearInterval(interval);
            }, tick);
        }, { threshold: 0.3 });
        observer.observe(el);
        return () => observer.disconnect();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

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

            {/* Featured Award */}
            {data.featuredAward && (
                <section ref={sectionRef} className="mt-8 md:mt-10 lg:mt-14">
                    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

                        <div className="grid gap-12 lg:grid-cols-2 items-center">

                            {/* Left — image */}
                            <div className={`relative h-80 sm:h-[420px] lg:h-[500px] rounded-[2rem] overflow-hidden shadow-xl shadow-[#d61b58]/10 transition-all duration-1000 ${isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-10"}`}>
                                <Image
                                    src={data.featuredAward.image ?? "/event/corporate1.jpg"}
                                    alt={data.featuredAward.imageAlt ?? "Featured Award"}
                                    fill
                                    className="object-cover hover:scale-105 transition-transform duration-700"
                                    sizes="(max-width:1024px) 100vw, 50vw"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
                                <span className="absolute top-5 left-5 inline-flex items-center gap-2 bg-[#d61b58] text-white text-xs font-bold uppercase tracking-widest px-4 py-2 rounded-full shadow-md shadow-[#d61b58]/30">
                                    <TablerIcons.IconTrophy className="h-4 w-4" />
                                    {data.featuredAward.year}
                                </span>
                            </div>

                            {/* Right — content */}
                            <div className={`space-y-5 transition-all duration-1000 ${isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10"}`}>
                                <h3 className="text-2xl sm:text-3xl lg:text-3xl font-extrabold text-slate-900 leading-tight">
                                    {data.featuredAward.title}
                                </h3>
                                <p className="text-sm font-semibold uppercase tracking-widest text-[#d61b58] border-l-4 border-[#d61b58] pl-4">
                                    {data.featuredAward.body}
                                </p>
                                <p className="text-sm sm:text-base text-slate-500 leading-7">
                                    {data.featuredAward.description}
                                </p>
                            </div>

                        </div>
                    </div>
                </section>
            )}

    
            {/* Trophy Wall — all awards */}
            {data.awards && data.awards.length > 0 && (
                <section className=" bg-[#fff5f8] py-8 md:py-10 lg:py-14 mt-8 md:mt-10 lg:mt-14">
                    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                        <div className="text-center mb-12">
                            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#d61b58] mb-2">
                                Trophy Wall
                            </p>
                            <h2 className="text-3xl sm:text-4xl lg:text-4xl font-extrabold text-slate-900">
                                All Our Awards
                            </h2>
                        </div>

                        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                            {data.awards.map((award: AwardsPageItem, idx: number) => (
                                <div
                                    key={idx}
                                    className="group flex flex-col bg-white rounded-[1.5rem] border border-[#f4d4e1] hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden"
                                >
                                    {/* Top colored header strip */}
                                    <div className="flex items-center justify-between bg-[#fff1f5] px-5 py-4 border-b border-[#f4d4e1]">
                                        <div className="flex items-center gap-3">
                                            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#d61b58] text-white shadow-md shadow-[#d61b58]/30 group-hover:scale-110 transition-transform duration-300">
                                                {renderIcon(award.icon, "h-5 w-5")}
                                            </div>
                                            <span className="text-xs font-bold uppercase tracking-widest text-[#d61b58]">
                                                {award.category}
                                            </span>
                                        </div>
                                        <span className="text-xs font-extrabold text-slate-400 bg-white border border-[#f4d4e1] px-3 py-1 rounded-full">
                                            {award.year}
                                        </span>
                                    </div>

                                    {/* Body */}
                                    <div className="flex flex-col flex-1 p-5 space-y-1">
                                        <h3 className="text-base font-extrabold text-slate-900 leading-snug">{award.title}</h3>
                                        <p className="text-xs font-semibold text-[#d61b58] uppercase tracking-wider">{award.body}</p>
                                        <p className="text-sm text-slate-500 leading-6 pt-1">{award.description}</p>
                                    </div>

                                    {/* Bottom accent line */}
                                    <div className="h-0.5 w-0 bg-[#d61b58] group-hover:w-full transition-all duration-500" />
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
            )}

    


        </main>
    );
}

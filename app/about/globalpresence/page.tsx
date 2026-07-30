"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { getGlobalPresenceData } from "../../src/lib/getData";
import type {
    GlobalPresenceStat,
    GlobalPresenceVariant,
} from "../../src/types/event";
import Link from "next/link";


export default function GlobalPresencePage() {
    const data: GlobalPresenceVariant = getGlobalPresenceData();
    const _dataRec = data as unknown as Record<string, unknown>;
    const heroBackground = (_dataRec['backgroundImage'] as string | undefined) ?? (_dataRec['backgroundimage'] as string | undefined) ?? (_dataRec['heroImage'] as string | undefined) ?? (_dataRec['image'] as string | undefined);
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
        <main className="min-h-screen bg-white font-sans">
            <section
                className="relative overflow-hidden lg:py-6 bg-[#fff5f8]"
                style={heroBackground ? { backgroundImage: `url(${heroBackground})`, backgroundSize: 'cover', backgroundPosition: 'center center', backgroundRepeat: 'no-repeat' } : undefined}
            >
                <div className="absolute inset-0 -z-10">
                    <div className="absolute inset-0 bg-black/50" />
                    <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/10 to-[#111111]/10 backdrop-blur-sm" />
                </div>

                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 text-center">
                    {data.pretitle && (
                        <p className="text-xs font-semibold uppercase tracking-[0.32em] text-[#d61b58] sm:text-sm">
                            {data.pretitle}
                        </p>
                    )}
                    <h1 className="mt-4 text-3xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
                        {data.title}
                    </h1>
                    {data.subtitle && (
                        <p className="mt-2  sm:text-xl md:text-2xl text-white font-medium">
                            {data.subtitle}
                        </p>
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

            <section ref={sectionRef} className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-16 lg:pt-16">
                <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
                    <div className={`space-y-8 transition-all duration-1000 ${isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-10"}`}>
                        {data.description && (
                            <p className="text-sm sm:text-base text-slate-500 leading-7">
                                {data.description}
                            </p>
                        )}

                        <div className="grid gap-4 sm:grid-cols-2">
                            {data.stats?.map((stat: GlobalPresenceStat, idx: number) => (
                                <div key={idx} className="rounded-[2rem] border border-[#f4d4e1] bg-white p-6 shadow-sm">
                                    <p className="text-3xl font-extrabold text-slate-900">{stat.value}</p>
                                    <p className="mt-2 text-sm uppercase tracking-[0.1em] text-[#d61b58]">{stat.label}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className={`rounded-[2rem] overflow-hidden shadow-xl shadow-[#d61b58]/10 transition-all duration-1000 ${isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10"}`}>
                        {data.worldImage && (
                            <Image
                                src={data.worldImage}
                                alt={data.worldImageAlt ?? "Global events gallery"}
                                width={1200}
                                height={800}
                                className="h-full w-full object-cover"
                            />
                        )}
                    </div>
                </div>
            </section>


        </main>
    );
}

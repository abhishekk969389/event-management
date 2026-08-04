"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { getOurStoryData } from "../../src/lib/getData";
import type { OurStoryVariant, OurStoryMilestone, OurStoryStat } from "../../src/types/event";


export default function OurStory() {
    const data: OurStoryVariant = getOurStoryData();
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
                    <h1 className="mt-4 text-3xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
                        {data.title}
                    </h1>
                    {data.subtitle && (
                        <p className="mt-2  sm:text-xl md:text-2xl text-white font-medium">{data.subtitle}</p>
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

            {/* Story + Image */}
            <section ref={sectionRef} className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 lg:py-16">
                <div className="grid gap-12 lg:grid-cols-2 items-center">
                    {/* Image */}
                    <div className={`relative h-80 sm:h-96 lg:h-[480px] rounded-[2rem] overflow-hidden shadow-xl shadow-[#d61b58]/10 transition-all duration-1000 ${isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-10"}`}>
                        {data.image && (
                            <Image src={data.image} alt={data.imageAlt ?? "Our Story"} fill className="object-cover hover:scale-105 transition-transform duration-700" sizes="(max-width:1024px) 100vw, 50vw" />
                        )}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
                    </div>

                    {/* Text */}
                    <div className={`space-y-6 transition-all duration-1000 delay-200 ${isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10"}`}>
                        {data.description && (
                            <p className="text-base sm:text-lg leading-8 text-slate-600">{data.description}</p>
                        )}
                        {data.description2 && (
                            <p className="text-base sm:text-lg leading-8 text-slate-600">{data.description2}</p>
                        )}
                        {data.quote && (
                            <blockquote className="border-l-4 border-[#d61b58] pl-5 italic text-slate-700 text-base sm:text-lg">
                                &ldquo;{data.quote}&rdquo;
                            </blockquote>
                        )}
                        {data.button && (
                            <Link href={data.button.href ?? "#"} className="inline-flex items-center gap-2 bg-[#d61b58] hover:bg-[#b01648] text-white font-semibold px-7 py-3 rounded-xl transition-colors text-sm sm:text-base">
                                {data.button.label}
                            </Link>
                        )}
                    </div>
                </div>
            </section>

            {/* Stats */}
            {data.stats && data.stats.length > 0 && (
                <section className="bg-[#d61b58] py-14">
                    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 text-center text-white">
                            {data.stats.map((stat: OurStoryStat, idx: number) => (
                                <div key={idx} className="space-y-1">
                                    <p className="text-3xl sm:text-4xl font-extrabold">{stat.value}</p>
                                    <p className="text-xs sm:text-sm uppercase tracking-widest text-pink-200">{stat.label}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
            )}

            {/* Milestones */}
            {data.milestones && data.milestones.length > 0 && (
                <section className="bg-white pt-16 lg:pt-16 overflow-hidden">
                    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                        <div className="text-center mb-14">
                            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#d61b58] mb-2">Timeline</p>
                            <h2 className="text-3xl sm:text-4xl lg:text-4xl font-extrabold text-slate-900">Our Journey</h2>
                            <p className="mt-2 text-slate-500 text-sm sm:text-base max-w-xl mx-auto">A decade of milestones that shaped who we are today.</p>
                        </div>

                        <div className="relative">
                            {/* horizontal connector line desktop */}
                            <div className="hidden lg:block absolute top-16 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-[#f4d4e1] to-transparent" />

                            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
                                {data.milestones.map((milestone: OurStoryMilestone, idx: number) => (
                                    <div key={idx} className="group relative flex flex-col items-center text-center">
                                        {/* Year bubble */}
                                        <div className="relative z-10 flex h-14 w-14 items-center justify-center rounded-full bg-[#d61b58] text-white font-extrabold text-sm shadow-lg shadow-[#d61b58]/30 mb-6 group-hover:scale-110 transition-transform duration-300">
                                            {milestone.year}
                                            <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-0.5 h-3 bg-[#d61b58]" />
                                        </div>

                                        {/* Card */}
                                        <div className="w-full bg-white rounded-[1.5rem] border border-[#f4d4e1] shadow-sm p-5 group-hover:shadow-xl group-hover:-translate-y-2 transition-all duration-300">
                                            {/* top accent bar */}
                                            <div className="w-8 h-1 rounded-full bg-[#d61b58] mx-auto mb-4" />
                                            <h3 className="text-base font-bold text-slate-900 mb-2">{milestone.title}</h3>
                                            <p className="text-xs text-slate-500 leading-5">{milestone.description}</p>
                                        </div>


                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>
            )}
        </main>
    );
}

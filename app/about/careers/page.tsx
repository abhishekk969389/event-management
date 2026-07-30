"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import * as TablerIcons from "@tabler/icons-react";
import type { SVGProps } from "react";
import { getCareersData } from "../../src/lib/getData";
import type {
    CareersFeature,
    CareersRole,
    CareersVariant,
    CareersStat,
    CareersCulturePoint,
} from "../../src/types/event";

const renderIcon = (iconName: string | undefined, className: string) => {
    const icons = TablerIcons as unknown as Record<string, React.ComponentType<SVGProps<SVGSVGElement>>>;
    const IconComp = (iconName && icons[iconName]) ?? TablerIcons.IconSparkles;
    const C = IconComp as React.ComponentType<SVGProps<SVGSVGElement>>;
    return <C className={className} />;
};

export default function CareersPage() {
    const data: CareersVariant = getCareersData();
    const [isVisible, setIsVisible] = useState(false);
    const sectionRef = useRef<HTMLDivElement>(null);
    const _dataRec = data as unknown as Record<string, unknown>;
    const heroBackground = (_dataRec['backgroundImage'] as string | undefined) ?? (_dataRec['backgroundimage'] as string | undefined) ?? (_dataRec['heroImage'] as string | undefined) ?? (_dataRec['image'] as string | undefined);

    useEffect(() => {
        const el = sectionRef.current;
        if (!el) return;
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                    observer.disconnect();
                }
            },
            { threshold: 0.2 }
        );
        observer.observe(el);
        return () => observer.disconnect();
    }, []);

    return (
        <main className="min-h-screen bg-white font-sans">
            <section
                className="relative w-full py-22 overflow-hidden"
                style={heroBackground ? { backgroundImage: `url(${heroBackground})`, backgroundSize: 'cover', backgroundPosition: 'center center', backgroundRepeat: 'no-repeat' } : undefined}
            >
                <div className="absolute inset-0 -z-10">
                    <div className="absolute inset-0 bg-black/50" />
                    <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/10 to-[#111111]/10 backdrop-blur-sm" />
                </div>
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
                    {data.pretitle && (
                        <p className="text-xs font-semibold uppercase tracking-[0.32em] text-pink-300 sm:text-sm">
                            {data.pretitle}
                        </p>
                    )}
                    <h1 className="mt-4 text-3xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
                        {data.title}
                    </h1>
                    {data.subtitle && (
                        <p className="mt-2  sm:text-xl md:text-2xl text-slate-200 font-medium">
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

            <section ref={sectionRef} className="bg-white py-16 lg:py-16">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="grid gap-12 lg:grid-cols-2 items-center">
                        <div className={`space-y-6 transition-all duration-1000 ${isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-10"}`}>
                            <p className="text-base sm:text-lg leading-8 text-slate-600 border-l-4 border-[#d61b58] pl-5 italic">
                                {data.description}
                            </p>
                            <p className="text-sm sm:text-base leading-7 text-slate-500">
                                Discover roles built for people who love creativity, logistics, client care, and premium event experiences.
                            </p>
                            <div className="grid gap-4 sm:grid-cols-2">
                                {data.stats?.map((stat: CareersStat, idx: number) => (
                                    <div key={idx} className="rounded-[2rem] border border-[#f4d4e1] bg-[#fff5f8] p-6 shadow-sm">
                                        <p className="text-3xl font-extrabold text-slate-900">{stat.value}</p>
                                        <p className="mt-2 text-sm uppercase tracking-[0.1em] text-[#d61b58]">{stat.label}</p>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className={`relative h-80 sm:h-[420px] lg:h-[500px] rounded-[2rem] overflow-hidden shadow-xl shadow-[#d61b58]/10 transition-all duration-1000 delay-200 ${isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10"}`}>
                            {data.heroImage && (
                                <Image src={data.heroImage} alt={data.heroImageAlt ?? "Careers at EventLab"} fill className="object-cover hover:scale-105 transition-transform duration-700" sizes="(max-width:1024px) 100vw, 50vw" />
                            )}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                        </div>
                    </div>
                </div>
            </section>

            <section className="bg-[#fff5f8] py-16 lg:py-16">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#d61b58] mb-2">
                            OPEN ROLES
                        </p>
                        <h2 className="text-3xl sm:text-4xl lg:text-4xl font-extrabold text-slate-900">
                            Current opportunities we’re hiring for
                        </h2>
                    </div>
                    <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
                        {data.roles?.map((role: CareersRole, idx: number) => (
                            <div key={idx} className="group rounded-xl border border-[#f4d4e1] bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
                                <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                                    <div>
                                        <p className="text-base sm:text-lg font-semibold text-slate-900">{role.title}</p>
                                        <p className="mt-1 text-xs uppercase tracking-[0.1em] text-[#d61b58]">
                                            {role.location} · {role.type}
                                        </p>
                                    </div>
                                    <span className="rounded-full bg-[#fde8ef] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.1em] text-[#d61b58]">
                                        {role.type}
                                    </span>
                                </div>
                                <p className="text-sm leading-5 text-slate-600 mb-4">{role.description}</p>
                                <Link
                                    href={role.applyHref ?? "#"}
                                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#d61b58] hover:text-[#b01648]"
                                >
                                    Apply Now
                                    <span aria-hidden="true">→</span>
                                </Link>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="bg-white py-16 lg:py-16">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#d61b58] mb-2">
                            WHY JOIN US
                        </p>
                        <h2 className="text-3xl sm:text-4xl lg:text-4xl font-extrabold text-slate-900">
                            Work with a team built for extraordinary events
                        </h2>
                    </div>
                    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        {data.benefits?.map((benefit: CareersFeature, idx: number) => (
                            <div key={idx} className="group overflow-hidden rounded-[2rem] border border-[#f4d4e1] bg-[#fff5f8] p-8 shadow-sm hover:shadow-xl transition-all duration-300">
                                <h3 className="text-xl font-semibold text-slate-900 mb-3">{benefit.title}</h3>
                                <p className="text-sm leading-6 text-slate-600">{benefit.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="bg-[#fff5f8] py-16 lg:py-16">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#d61b58] mb-2">
                            CULTURE
                        </p>
                        <h2 className="text-3xl sm:text-4xl lg:text-4xl font-extrabold text-slate-900">
                            The values that guide our team
                        </h2>
                    </div>
                    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        {data.culture?.map((item: CareersCulturePoint, idx: number) => (
                            <div key={idx} className="group rounded-[2rem] border border-[#f4d4e1] bg-white p-8 shadow-sm hover:shadow-xl transition-all duration-300">
                                <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-[#fde8ef] text-[#d61b58]">
                                    {renderIcon("IconSparkles", "h-7 w-7")}
                                </div>
                                <h3 className="text-xl font-semibold text-slate-900 mb-3">{item.title}</h3>
                                <p className="text-sm leading-6 text-slate-600">{item.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="bg-[#d61b58] py-16 lg:py-20 text-white">
                <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 text-center">
                    {data.quote && (
                        <p className="text-xl sm:text-2xl font-semibold leading-tight">{data.quote}</p>
                    )}
                    {data.quoteAuthor && (
                        <p className="mt-4 text-sm uppercase tracking-[0.28em] text-[#ffe4f0]">
                            {data.quoteAuthor}
                        </p>
                    )}
                    {data.ctaLabel && (
                        <Link
                            href={data.ctaHref ?? "#"}
                            className="mt-10 inline-flex items-center justify-center rounded-full bg-white px-8 py-4 text-sm font-semibold text-[#d61b58] shadow-xl shadow-[#00000026] hover:bg-slate-100 transition"
                        >
                            {data.ctaLabel}
                        </Link>
                    )}
                </div>
            </section>
        </main>
    );
}

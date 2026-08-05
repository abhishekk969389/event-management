"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import * as TablerIcons from "@tabler/icons-react";
import type { SVGProps } from "react";
import { getTeamsData } from "../../src/lib/getData";
import type { TeamsVariant, TeamMember, TeamDepartment, TeamStat } from "../../src/types/event";

const renderIcon = (iconName: string | undefined, className: string) => {
    const icons = TablerIcons as unknown as Record<string, React.ComponentType<SVGProps<SVGSVGElement>>>;
    const IconComp = (iconName && icons[iconName]) ?? TablerIcons.IconSparkles;
    const C = IconComp as React.ComponentType<SVGProps<SVGSVGElement>>;
    return <C className={className} />;
};

export default function TeamsPage() {
    const data: TeamsVariant = getTeamsData();
    const [activeTab, setActiveTab] = useState("all");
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
    const _dataRec = data as unknown as Record<string, unknown>;
    const heroBackground = (_dataRec['backgroundImage'] as string | undefined) ?? (_dataRec['backgroundimage'] as string | undefined) ?? (_dataRec['heroImage'] as string | undefined) ?? (_dataRec['image'] as string | undefined);

    const filtered = (data.members ?? []).filter(
        (m: TeamMember) => activeTab === "all" || m.department === activeTab
    );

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

            {/* Team Members */}
            <section ref={sectionRef} className="bg-[#fff5f8] py-16 lg:py-16">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">



                    {data.departments && data.departments.length > 0 && (
                        <div className={`flex flex-wrap justify-center gap-2 mb-12 transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}>
                            {data.departments.map((dept: TeamDepartment, idx: number) => (
                                <button
                                    key={idx}
                                    onClick={() => setActiveTab(dept.value ?? "all")}
                                    className={`px-5 py-2 rounded-full cursor-pointer border text-xs font-bold uppercase tracking-widest transition-all duration-200 ${activeTab === dept.value
                                        ? "border-[#d61b58] bg-[#fce7ef] text-[#b01648] shadow-md shadow-[#d61b58]/20"
                                        : "border-[#d61b58] text-[#d61b58] hover:bg-[#fce7ef]"
                                        }`}
                                >
                                    {dept.label}
                                </button>
                            ))}
                        </div>
                    )}

                    {/* Cards — horizontal layout */}
                    <div className={`grid gap-6 sm:grid-cols-2 lg:grid-cols-3 transition-all duration-1000 delay-200 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}>
                        {filtered.map((member: TeamMember, idx: number) => (
                            <div
                                key={idx}
                                className="group flex flex-col overflow-hidden rounded-[2rem] border border-[#f4d4e1] bg-white hover:shadow-2xl hover:-translate-y-2 transition-all duration-300"
                            >
                                {/* Image */}
                                <div className="relative h-64 overflow-hidden">
                                    <Image
                                        src={member.image ?? "/event/team1.jpg"}
                                        alt={member.name ?? "Team Member"}
                                        fill
                                        className="object-cover group-hover:scale-105 transition-transform duration-700"
                                        sizes="(max-width:1024px) 100vw, 33vw"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

                                    {/* Department badge */}
                                    <span className="absolute top-4 left-4 bg-white/90 text-[#d61b58] text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full">
                                        {member.department}
                                    </span>
                                </div>

                                {/* Content */}
                                <div className="flex flex-col flex-1 p-6">

                                    <h3 className="text-lg font-extrabold text-slate-900">{member.name}</h3>
                                    <p className="text-xs font-semibold uppercase tracking-widest text-[#d61b58] mb-2">{member.role}</p>

                                    <p className="text-sm text-slate-500 leading-5 flex-1">{member.bio}</p>

                                    {/* Divider */}
                                    <div className="my-2 h-px bg-[#f4d4e1]" />

                                    {/* Social links */}
                                    {member.social && (
                                        <div className="flex items-center gap-3">
                                            {member.social.linkedin && (
                                                <Link href={member.social.linkedin} className="flex h-8 w-8 items-center justify-center rounded-full bg-white border border-[#f4d4e1] text-slate-600 hover:text-[#d61b58] hover:border-[#d61b58] transition-colors duration-200">
                                                    {renderIcon("IconBrandLinkedin", "h-4 w-4")}
                                                </Link>
                                            )}
                                            {member.social.twitter && (
                                                <Link href={member.social.twitter} className="flex h-8 w-8 items-center justify-center rounded-full bg-white border border-[#f4d4e1] text-slate-600 hover:text-[#d61b58] hover:border-[#d61b58] transition-colors duration-200">
                                                    {renderIcon("IconBrandTwitter", "h-4 w-4")}
                                                </Link>
                                            )}
                                            {member.social.instagram && (
                                                <Link href={member.social.instagram} className="flex h-8 w-8 items-center justify-center rounded-full bg-white border border-[#f4d4e1] text-slate-600 hover:text-[#d61b58] hover:border-[#d61b58] transition-colors duration-200">
                                                    {renderIcon("IconBrandInstagram", "h-4 w-4")}
                                                </Link>
                                            )}
                                        </div>
                                    )}
                                </div>

                                {/* Bottom accent line */}
                                <div className="h-0.5 w-0 bg-[#d61b58] group-hover:w-full transition-all duration-500 rounded-b-[2rem]" />
                            </div>
                        ))}
                    </div>
                </div>
            </section>


            {/* Join CTA */}
            {data.joinTitle && (
                <section className=" pt-16 lg:pt-16">
                    <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 text-center">
                        <div className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-[#fde8ef] text-[#d61b58] mb-6 mx-auto">
                            {renderIcon("IconRocket", "h-8 w-8")}
                        </div>
                        <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mb-4">
                            {data.joinTitle}
                        </h2>
                        <p className="text-slate-500 text-sm sm:text-base leading-7 mb-8 max-w-xl mx-auto">
                            {data.joinDescription}
                        </p>
                        {data.joinButton1 && (
                            <Link
                                href={data.joinButton1.href ?? "#"}
                                className="inline-flex items-center gap-2 bg-[#d61b58] hover:bg-[#b01648] text-white font-bold px-8 py-4 rounded-xl transition-colors text-sm sm:text-base shadow-lg shadow-[#d61b58]/30"
                            >
                                {data.joinButton1.label}
                                {renderIcon("IconArrowRight", "h-4 w-4")}
                            </Link>
                        )}
                    </div>
                </section>
            )}

        </main>
    );
}

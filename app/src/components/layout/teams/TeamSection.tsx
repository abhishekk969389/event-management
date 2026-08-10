"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import * as TablerIcons from "@tabler/icons-react";
import type { SVGProps } from "react";
import type { TeamsVariant, TeamMember, TeamDepartment } from "../../../types/event";

const renderIcon = (iconName: string | undefined, className: string) => {
    const icons = TablerIcons as unknown as Record<string, React.ComponentType<SVGProps<SVGSVGElement>>>;
    const IconComp = (iconName && icons[iconName]) ?? TablerIcons.IconSparkles;
    const C = IconComp as React.ComponentType<SVGProps<SVGSVGElement>>;
    return <C className={className} />;
};

export default function TeamSection({ data }: { data: TeamsVariant }) {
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

    const filtered = (data.members ?? []).filter(
        (m: TeamMember) => activeTab === "all" || m.department === activeTab
    );

    return (
        <>
            {/* Team Members */}
            <section ref={sectionRef} className="mt-8 md:mt-10 lg:mt-14">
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
                                <Link 
                                    href={`/src/pages/teamdetails?id=${member.id || (member.name ?? "").toLowerCase().replace(/\s+/g, "-")}`}
                                    className="flex flex-col flex-1 cursor-pointer"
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
                                    <div className="flex flex-col flex-1 p-6 pb-2">
                                        <h3 className="text-lg font-extrabold text-slate-900 group-hover:text-[#d61b58] transition-colors duration-200">{member.name}</h3>
                                        <p className="text-xs font-semibold uppercase tracking-widest text-[#d61b58] mb-2">{member.role}</p>
                                        <p className="text-sm text-slate-500 leading-5 flex-1">{member.bio}</p>
                                    </div>
                                </Link>

                                <div className="px-6 pb-6 pt-2">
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
                <section className=" mt-8 md:mt-10 lg:mt-14">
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
                                className="inline-flex items-center gap-2 bg-[#d61b58] hover:bg-[#b01648] text-white font-bold px-8 py-4 rounded-[20px] transition-colors text-sm sm:text-base shadow-lg shadow-[#d61b58]/30"
                            >
                                {data.joinButton1.label}
                                {renderIcon("IconArrowRight", "h-4 w-4")}
                            </Link>
                        )}
                    </div>
                </section>
            )}
        </>
    );
}

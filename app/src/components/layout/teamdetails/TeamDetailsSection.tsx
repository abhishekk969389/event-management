"use client";

import Image from "next/image";
import Link from "next/link";
import * as TablerIcons from "@tabler/icons-react";
import type { SVGProps } from "react";
import type { TeamMember } from "../../../types/event";

const renderIcon = (iconName: string | undefined, className: string) => {
    const icons = TablerIcons as unknown as Record<string, React.ComponentType<SVGProps<SVGSVGElement>>>;
    const IconComp = (iconName && icons[iconName]) ?? TablerIcons.IconSparkles;
    const C = IconComp as React.ComponentType<SVGProps<SVGSVGElement>>;
    return <C className={className} />;
};

export default function TeamDetailsSection({ member }: { member: TeamMember }) {
    return (
        <section className="mx-auto max-w-7xl px-4 mt-8 md:mt-10 lg:mt-14 sm:px-6 lg:px-8">
            <div className="grid items-start gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
                
                {/* Left side — Sticky Profile Card */}
                <div className="relative lg:sticky lg:top-28">
                    <div className="group overflow-hidden rounded-[2.5rem] border border-[#f4d4e1] bg-white p-6 shadow-[0_20px_60px_-30px_rgba(214,27,88,0.25)] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_30px_80px_-30px_rgba(214,27,88,0.35)]">
                        
                        {/* Profile Image */}
                        <div className="relative h-[22rem] w-full overflow-hidden rounded-[2rem] sm:h-[26rem] lg:h-[30rem]">
                            <Image
                                src={member.image ?? "/event/team1.jpg"}
                                alt={member.name ?? "Team Member"}
                                fill
                                className="object-cover transition-all duration-700 group-hover:scale-105 group-hover:brightness-110"
                                sizes="(max-width: 1024px) 100vw, 45vw"
                                priority
                            />
                            
                            {/* Department Badge */}
                            {member.department && (
                                <span className="absolute top-4 left-4 bg-[#d61b58] text-white text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full shadow-lg shadow-[#d61b58]/20">
                                    {member.department}
                                </span>
                            )}
                        </div>

                        {/* Contact details */}
                        <div className="mt-8 space-y-4">
                            <h4 className="text-xs font-extrabold uppercase tracking-widest text-slate-400">Contact Details</h4>
                            <div className="h-px bg-[#f4d4e1]" />
                            
                            {member.email && (
                                <div className="flex items-center gap-3 text-slate-700">
                                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#fee4ee] text-[#d61b58]">
                                        {renderIcon("IconMail", "h-5 w-5")}
                                    </div>
                                    <div>
                                        <p className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">Email Address</p>
                                        <a href={`mailto:${member.email}`} className="text-sm font-bold text-slate-800 hover:text-[#d61b58] transition-colors">
                                            {member.email}
                                        </a>
                                    </div>
                                </div>
                            )}

                            {member.phone && (
                                <div className="flex items-center gap-3 text-slate-700">
                                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#fee4ee] text-[#d61b58]">
                                        {renderIcon("IconPhone", "h-5 w-5")}
                                    </div>
                                    <div>
                                        <p className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">Phone Number</p>
                                        <a href={`tel:${member.phone}`} className="text-sm font-bold text-slate-800 hover:text-[#d61b58] transition-colors">
                                            {member.phone}
                                        </a>
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Social Links */}
                        {member.social && (
                            <div className="mt-8">
                                <h4 className="text-xs font-extrabold uppercase tracking-widest text-slate-400 mb-3">Connect</h4>
                                <div className="flex items-center gap-3">
                                    {member.social.linkedin && (
                                        <Link href={member.social.linkedin} className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white border border-[#f4d4e1] text-slate-600 hover:text-white hover:bg-[#d61b58] hover:border-[#d61b58] hover:-translate-y-1 transition-all duration-300 shadow-sm">
                                            {renderIcon("IconBrandLinkedin", "h-5 w-5")}
                                        </Link>
                                    )}
                                    {member.social.twitter && (
                                        <Link href={member.social.twitter} className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white border border-[#f4d4e1] text-slate-600 hover:text-white hover:bg-[#d61b58] hover:border-[#d61b58] hover:-translate-y-1 transition-all duration-300 shadow-sm">
                                            {renderIcon("IconBrandTwitter", "h-5 w-5")}
                                        </Link>
                                    )}
                                    {member.social.instagram && (
                                        <Link href={member.social.instagram} className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white border border-[#f4d4e1] text-slate-600 hover:text-white hover:bg-[#d61b58] hover:border-[#d61b58] hover:-translate-y-1 transition-all duration-300 shadow-sm">
                                            {renderIcon("IconBrandInstagram", "h-5 w-5")}
                                        </Link>
                                    )}
                                </div>
                            </div>
                        )}

                    </div>
                </div>

                {/* Right side — Info & Biography */}
                <div className="pt-4 lg:pt-0">
                    
                    {/* Header Name & Role */}
                    <div>
                        <span className="text-xs font-extrabold uppercase tracking-widest text-[#d61b58] bg-[#fee4ee] px-3.5 py-1.5 rounded-lg">
                            {member.role}
                        </span>
                        <h1 className="mt-4 font-extrabold tracking-tight text-slate-900 text-3xl sm:text-3xl md:text-4xl">
                            {member.name}
                        </h1>
                        <p className="mt-3 text-lg font-medium text-slate-500">
                            Department: <span className="font-bold text-slate-700 capitalize">{member.department}</span>
                        </p>
                    </div>

                    {/* Tagline / Mini Bio Quote */}
                    {member.bio && (
                        <div className="mt-8 border-l-4 border-[#d61b58] pl-5">
                            <p className="text-md md:text-lg italic leading-relaxed text-slate-700 font-medium">
                                &quot;{member.bio}&quot;
                            </p>
                        </div>
                    )}

                    {/* Long Bio */}
                    {member.longBio && (
                        <div className="mt-8 space-y-6 text-slate-600 leading-relaxed">
                            <h3 className="text-2xl font-bold text-slate-900">About Me</h3>
                            <p className="text-base sm:text-[17px]">
                                {member.longBio}
                            </p>
                        </div>
                    )}

                    {(member.skills?.length || member.stats?.length) && (
                        <div className="mt-8 space-y-6">
                            {member.skills && member.skills.length > 0 && (
                                <div className="rounded-[2rem] border border-[#f4d4e1] bg-gradient-to-br from-[#fff7fa] to-white p-6 shadow-sm shadow-[#d61b58]/5">
                                    <h3 className="text-xl font-bold text-slate-900">Core Strengths</h3>
                                    <div className="mt-5 grid gap-3 sm:grid-cols-2">
                                        {member.skills.map((skill, index) => (
                                            <div key={`${skill}-${index}`} className="group flex items-start gap-3 rounded-2xl border border-[#f4d4e1] bg-white p-4 transition-all duration-300 hover:-translate-y-1 hover:border-[#d61b58] hover:shadow-[0_15px_35px_-20px_rgba(214,27,88,0.35)]">
                                                <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#fee4ee] text-[#d61b58]">
                                                    {renderIcon("IconSparkles", "h-4 w-4")}
                                                </div>
                                                <div>
                                                    <p className="font-semibold text-slate-800">{skill}</p>
                                                    <p className="mt-1 text-sm text-slate-500">A key part of the experience I bring to every project.</p>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}

                        </div>
                    )}

                </div>

            </div>
        </section>
    );
}

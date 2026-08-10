"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import * as TablerIcons from "@tabler/icons-react";
import type { SVGProps } from "react";
import { getSpeakersData, getTeamsData } from "../../lib/getData";
import type { SpeakersVariant, TeamsVariant, TeamMember } from "../../types/event";

const renderIcon = (iconName?: string, className: string = "h-4 w-4") => {
  const icons = TablerIcons as unknown as Record<string, React.ComponentType<SVGProps<SVGSVGElement>>>;
  const safeName = iconName ?? "IconArrowRight";
  const IconComp = icons[safeName] ?? TablerIcons.IconArrowRight;
  const C = IconComp as React.ComponentType<SVGProps<SVGSVGElement>>;
  return <C className={className} />;
};

const SpeakersSection = () => {
  const data = getSpeakersData() as SpeakersVariant;
  const teamsData = getTeamsData() as TeamsVariant;
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="w-full mt-8 md:mt-10 lg:mt-14">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-6 text-center sm:mb-8">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[#d61b58]">
            {data.pretitle}
          </p>
          <h2 className="mt-2 text-3xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900">
            {data.title}
          </h2>
          {data.description && (
            <p className="mx-auto mt-1 max-w-2xl text-sm sm:text-base md:text-lg text-slate-600">
              {data.description}
            </p>
          )}
        </div>

        <div className={`grid gap-6 sm:grid-cols-2 lg:grid-cols-3 transition-all duration-1000 delay-200 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}>
          {(teamsData.members ?? []).slice(0, 3).map((member: TeamMember, idx: number) => (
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
                    sizes="(max-width: 1024px) 100vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

                  {/* Department badge */}
                  {member.department && (
                    <span className="absolute top-4 left-4 bg-white/90 text-[#d61b58] text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full">
                      {member.department}
                    </span>
                  )}
                </div>

                {/* Content */}
                <div className="flex flex-col flex-1 p-6 pb-2">
                  <h3 className="text-lg font-extrabold text-slate-900 group-hover:text-[#d61b58] transition-colors duration-200">
                    {member.name}
                  </h3>
                  <p className="text-xs font-semibold uppercase tracking-widest text-[#d61b58] mb-2">
                    {member.role}
                  </p>
                  <p className="text-sm text-slate-500 leading-5 flex-1">
                    {member.bio}
                  </p>
                </div>
              </Link>

              <div className="px-6 pb-6 pt-2">
                {/* Divider */}
                <div className="my-2 h-px bg-[#f4d4e1]" />

                {/* Social links */}
                {member.social && (
                  <div className="flex items-center gap-3">
                    {member.social.linkedin && (
                      <Link
                        href={member.social.linkedin}
                        className="flex h-8 w-8 items-center justify-center rounded-full bg-white border border-[#f4d4e1] text-slate-600 hover:text-[#d61b58] hover:border-[#d61b58] transition-colors duration-200"
                      >
                        {renderIcon("IconBrandLinkedin", "h-4 w-4")}
                      </Link>
                    )}
                    {member.social.twitter && (
                      <Link
                        href={member.social.twitter}
                        className="flex h-8 w-8 items-center justify-center rounded-full bg-white border border-[#f4d4e1] text-slate-600 hover:text-[#d61b58] hover:border-[#d61b58] transition-colors duration-200"
                      >
                        {renderIcon("IconBrandTwitter", "h-4 w-4")}
                      </Link>
                    )}
                    {member.social.instagram && (
                      <Link
                        href={member.social.instagram}
                        className="flex h-8 w-8 items-center justify-center rounded-full bg-white border border-[#f4d4e1] text-slate-600 hover:text-[#d61b58] hover:border-[#d61b58] transition-colors duration-200"
                      >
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

        {teamsData?.joinButton && (
          <div className="mt-10 flex justify-center">
            <Link href={teamsData.joinButton.href ?? '/src/pages/teams'} className="group inline-flex h-14 items-center justify-center rounded-full bg-[#d61b58] px-6 text-sm font-semibold text-white shadow-xl shadow-[#d61b58]/10 transition hover:bg-[#b01648] whitespace-nowrap">
              {teamsData.joinButton.label ?? 'View Teams'}
              <span className="ml-3 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/15 transition-transform duration-300 group-hover:translate-x-3" aria-hidden>
                {renderIcon(teamsData.joinButton.icon ?? 'IconArrowRight', 'h-4 w-4')}
              </span>
            </Link>
          </div>
        )}
      </div>
    </section>
  );
};

export default SpeakersSection;

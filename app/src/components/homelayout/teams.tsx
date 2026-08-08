"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import * as TablerIcons from "@tabler/icons-react";
import type { SVGProps } from "react";
import { getSpeakersData, getTeamsData } from "../../lib/getData";
import type { SpeakersVariant } from "../../types/event";

const renderIcon = (iconName?: string, className: string = "h-4 w-4") => {
  const icons = TablerIcons as unknown as Record<string, React.ComponentType<SVGProps<SVGSVGElement>>>;
  const safeName = iconName ?? "IconArrowRight";
  const IconComp = icons[safeName] ?? TablerIcons.IconArrowRight;
  const C = IconComp as React.ComponentType<SVGProps<SVGSVGElement>>;
  return <C className={className} />;
};

const SpeakersSection = () => {
  const data = getSpeakersData() as SpeakersVariant;
  const teamsData = getTeamsData?.();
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
      { threshold: 0.25 }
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

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {(data.items ?? []).map((speaker, idx: number) => (
            <div
              key={idx}
              className={`overflow-hidden rounded-[2rem] border border-slate-200 bg-slate-50 shadow-sm transition duration-700 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'} hover:-translate-y-1 hover:shadow-xl`}
              style={{ transitionDelay: `${idx * 100}ms` }}
            >
              <div className="relative h-64 overflow-hidden bg-gray-100 sm:h-72 group">
                <Image
                  src={speaker.image ?? '/'}
                  alt={speaker.name ?? 'Speaker'}
                  fill
                  className="object-cover transition duration-500 group-hover:scale-105"
                  sizes="(max-width: 1024px) 100vw, 33vw"
                />
              </div>
              <div className="bg-[#d61b58] px-5 py-4 text-center text-white sm:px-6">
                <h3 className="text-lg font-bold sm:text-xl">{speaker.name}</h3>
                <p className="mt-2 text-sm text-white/80">{speaker.role}</p>
              </div>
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

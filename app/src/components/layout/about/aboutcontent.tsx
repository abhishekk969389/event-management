"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import * as TablerIcons from "@tabler/icons-react";
import type { SVGProps } from "react";
import { getAboutUsPageData } from "../../../lib/getData";
import type { AboutUsPageStat, AboutUsPageValue, AboutUsPageVariant } from "../../../types/event";

const renderIcon = (iconName: string | undefined, className: string) => {
  const icons = TablerIcons as unknown as Record<string, React.ComponentType<SVGProps<SVGSVGElement>>>;
  const IconComp = (iconName && icons[iconName]) ?? TablerIcons.IconSparkles;
  const C = IconComp as React.ComponentType<SVGProps<SVGSVGElement>>;
  return <C className={className} />;
};

  interface AboutContentProps {
  data: AboutUsPageVariant;
}

export default function AboutContent({ data }: AboutContentProps) {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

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
      { threshold: 0.1 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);




  return (
    <main className="min-h-screen bg-white font-sans  ">

      <section ref={sectionRef} className="bg-white mt-8 md:mt-10 lg:mt-14">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:px-8">
          <div className={`space-y-6 transition-all duration-700 ${isVisible ? "translate-x-0 opacity-100" : "-translate-x-8 opacity-0"}`}>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#d61b58]">
              {data.pretitle}
            </p>

            {data.description && (
              <p className="text-sm sm:text-base leading-7 text-slate-500">{data.description}</p>
            )}
            {data.description2 && (
              <p className="text-sm sm:text-base leading-7 text-slate-500">{data.description2}</p>
            )}
            {data.quote && (
              <blockquote className="rounded-2xl border-l-4 border-[#d61b58] bg-[#fff5f8] p-5 text-lg italic text-slate-700">
                “{data.quote}”
              </blockquote>
            )}
          </div>
           
        
          <div className={` relative h-80 overflow-hidden rounded-[2rem] shadow-xl shadow-[#d61b58]/10 transition-all duration-700 delay-200 sm:h-[350px] ${isVisible ? "translate-x-0 opacity-100" : "translate-x-8 opacity-0"}`}>
            {data.image && (
              <Image
                src={data.image}
                alt={data.imageAlt ?? "About us"}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
          </div>
        </div>
        <div className="mx-auto mt-10 grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:px-8">
          {/* Left Image */}
           <div className={`relative h-80 overflow-hidden rounded-[2rem] shadow-xl shadow-[#d61b58]/10 transition-all duration-700 delay-200 sm:h-[350px] ${isVisible ? "translate-x-0 opacity-100" : "translate-x-8 opacity-0"}`}>
            {data.image2 && (
              <Image
                src={data.image2}
                alt={data.image2Alt ?? "About us"}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            )}

            <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />
          </div>

          {/* Right Content */}
           <div className={`space-y-6 transition-all duration-700 ${isVisible ? "translate-x-0 opacity-100" : "-translate-x-8 opacity-0"}`}>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#d61b58]">
              {data.pretitle}
            </p>

            {data.description && (
              <p className="text-sm sm:text-base leading-7 text-slate-500">{data.description1}</p>
            )}
            {data.description2 && (
              <p className="text-sm sm:text-base leading-7 text-slate-500">{data.description3}</p>
            )}
            {data.quote && (
              <blockquote className="rounded-2xl border-l-4 border-[#d61b58] bg-[#fff5f8] p-5 text-lg italic text-slate-700">
                “{data.quoteRole}”
              </blockquote>
            )}
          </div>
        </div>
      </section>

      {data.stats && data.stats.length > 0 && (
        <section className=" mt-8 md:mt-10 lg:mt-14">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-6 md:grid-cols-3">
              {data.stats.map((stat: AboutUsPageStat, index: number) => (
                <div key={index} className="rounded-[1.75rem] border border-[#f4d4e1] bg-white p-7 shadow-sm">
                  <p className="text-3xl font-black text-[#d61b58]">{stat.value}</p>
                  <h3 className="mt-2 text-lg font-semibold text-slate-900">{stat.label}</h3>
                  {stat.desc && <p className="mt-3 text-sm leading-7 text-slate-600">{stat.desc}</p>}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {data.values && data.values.length > 0 && (
        <section className="bg-white  mt-8 md:mt-10 lg:mt-14">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-12 text-center">
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#d61b58] mb-2">
                Why Choose Us
              </p>
              <h2 className="text-3xl sm:text-4xl lg:text-4xl font-extrabold text-slate-900">
                The values behind every experience
              </h2>
            </div>

            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
              {data.values.map((value: AboutUsPageValue, index: number) => (
                <div key={index} className="rounded-[1.5rem] border border-[#f4d4e1] bg-[#fff5f8] p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[#d61b58] text-white">
                    {renderIcon(value.icon, "h-6 w-6")}
                  </div>
                  <h3 className="text-lg font-semibold text-slate-900">{value.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-600">{value.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}




    </main>
  );
}

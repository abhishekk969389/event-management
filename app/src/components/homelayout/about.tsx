"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { getAboutData } from "../../lib/getData";
import type { AboutVariant, Button } from "../../types/event";

const AboutSection = () => {
  const data = getAboutData() as AboutVariant;
  const stats = data.stats ?? [];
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

  const primaryButton: Button | undefined = (data.buttons ?? []).find((button: Button) => button.label?.toLowerCase().includes('consult')) ?? data.buttons?.[0];
  const cardStat = stats[0];

  return (
    <section ref={sectionRef} className="relative w-full bg-white mt-8 md:mt-10 lg:mt-12  overflow-hidden">
      {data.backgroundImage && (
        <div className="pointer-events-none absolute inset-0 -z-10 opacity-20">
          <Image src={data.backgroundImage} alt={data.backgroundImageTitle ?? 'Background'} fill className="object-cover" sizes="100vw" />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#fff5f8]" />
        </div>
      )}

      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-6 text-center lg:mb-12">
          {data.pretitle && (
            <p className="inline-flex  mt-0 md:mt-4 items-center rounded-full bg-[#fff1f5] px-3 py-1 text-xs sm:text-sm font-semibold uppercase tracking-[0.25em] text-[#d61b58]">
              {data.pretitle}
            </p>
          )}
          <h2 className="mt-2 text-3xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900">
            {data.title}
          </h2>
          {data.subtitle && (
            <p className="mx-auto mt-1 max-w-2xl text-sm sm:text-base md:text-lg text-slate-600">
              {data.subtitle}
            </p>
          )}
        </div>

        <div className="grid gap-8 lg:grid-cols-[1.1fr_.9fr] items-center">
          <div className="relative">
            <div className={`relative h-[18rem] sm:h-[20rem] md:h-[22rem] lg:h-[24rem] w-full overflow-hidden rounded-[2rem] bg-[#fdf2f7] shadow-xl shadow-[#d61b58]/10 transition-transform duration-1000 ${isVisible ? 'translate-x-0 opacity-100' : 'translate-x-10 opacity-0'}`}>
              {data.sideImage ? (
                <Image
                  src={data.sideImage}
                  alt={data.sideImageTitle || 'About image'}
                  fill
                  className="object-cover transition-transform duration-500 ease-out hover:scale-105"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              ) : null}
            </div>

            {cardStat && (
              <div className={`absolute left-4 bottom-4 sm:left-6 sm:bottom-6 w-44 sm:w-52 rounded-[1rem] bg-[#d61b58] p-4 sm:p-5 text-white shadow-2xl shadow-[#d61b58]/30 transition-transform duration-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'}`}>
                <p className="text-3xl sm:text-4xl font-bold tracking-tight">{cardStat.value}</p>
                <p className="mt-2 text-[10px] sm:text-xs uppercase tracking-[0.3em] text-[#ffe4f0]">{cardStat.label}</p>
              </div>
            )}
          </div>

          <div className={`space-y-8 transition-all duration-1000 ${isVisible ? 'translate-x-0 opacity-100' : 'translate-x-10 opacity-0'}`}>
            <div className="space-y-5 text-slate-700">
              {data.desc && <p className="text-sm text-justify sm:text-base md:text-md leading-6 md:leading-6 lg:leading-6">{data.desc}</p>}
              {data.desc2 && <p className="text-sm  text-justify sm:text-base md:text-md leading-6 md:leading-6 lg:leading-6">{data.desc2}</p>}
              {data.extraDesc && <p className="text-sm sm:text-base md:text-lg leading-6 md:leading-6 lg:leading-6">{data.extraDesc}</p>}
            </div>

            <div className="">
              {primaryButton ? (
                <Link
                  href={primaryButton.href ?? '#'}
                  className={`inline-flex items-center justify-center rounded-[20px] px-5 py-2 text-sm sm:px-6 sm:py-3 sm:text-base md:px-7 md:py-3 md:text-base font-semibold transition ${primaryButton.variant === 'secondary' ? 'border border-[#d61b58] bg-white text-[#d61b58] hover:bg-[#fdf2f6]' : 'bg-[#d61b58] text-white hover:bg-[#b01648]'}`}>
                  {primaryButton.label ?? 'Get consultation'}
                </Link>
              ) : (
                <Link
                  href={data.buttons?.[0]?.href ?? '#'}
                  className="inline-flex items-center justify-center rounded-[20px] bg-[#d61b58] px-5 py-3 text-sm sm:px-6 sm:py-3 sm:text-base md:px-7 md:py-4 md:text-base font-semibold text-white hover:bg-[#b01648] transition">
                  {data.buttons?.[0]?.label ?? 'Get consultation'}
                </Link>
              )}
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
};

export default AboutSection;



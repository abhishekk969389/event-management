"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import * as TablerIcons from "@tabler/icons-react";
import { getGalleryData } from "../../lib/getData";
import NextImage from "next/image";
import type { GalleryVariant, GalleryImage } from "../../types/event";
import type { SVGProps } from "react";

const GallerySection = () => {
  const data = getGalleryData() as GalleryVariant;
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const showSection = () => setIsVisible(true);

    showSection();
    const fallbackTimer = window.setTimeout(showSection, 250);

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          showSection();
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(section);
    return () => {
      observer.disconnect();
      window.clearTimeout(fallbackTimer);
    };
  }, []);

  const renderIcon = (iconName?: string, className: string = "h-5 w-5") => {
    const icons = TablerIcons as unknown as Record<string, React.ComponentType<SVGProps<SVGSVGElement>>>;
    const safeIconName = iconName ?? "IconSparkles";
    const IconComp = icons[safeIconName] ?? TablerIcons.IconSparkles;
    const C = IconComp as React.ComponentType<SVGProps<SVGSVGElement>>;
    return <C className={className} />;
  };

  return (
    <section
      ref={sectionRef}
      id="gallery"
      className="relative w-full overflow-hidden mt-8 md:mt-10 lg:mt-14"
    >
      <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-6 text-center sm:mb-8">
          <p className="text-sm font-semibold uppercase tracking-[0.32em] text-[#d61b58]">
            {data.pretitle}
          </p>
          <h2 className="mt-2 text-3xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900">
            {data.title}
          </h2>
          {data.description && (
            <p className="mx-auto mt-1 max-w-2xl text-sm sm:text-base md:text-lg text-slate-600 sm:leading-6">
              {data.description}
            </p>
          )}
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {(data.images ?? []).map((image: GalleryImage, idx: number) => (
             <a
                key={idx}
               href={`/src/pages/gallery/preview?type=homepage&index=${idx}`}
               target="_blank"
              rel="noopener noreferrer"
              className={`block overflow-hidden rounded-[2rem] border border-[#f4d4e1] bg-white shadow-[0_25px_80px_-45px_rgba(214,27,88,0.35)] transition duration-700 ${
               isVisible
               ? "translate-y-0 opacity-100"
               : "translate-y-10 opacity-0"
                } hover:-translate-y-1`}
                style={{ transitionDelay: `${idx * 100}ms` }}
             >
             <div className="relative h-72 overflow-hidden sm:h-80 group">

              <NextImage
               src={image.src ?? "/"}
                alt={image.alt ?? "Gallery image"}
               fill
                className="
                 object-cover
                  transition duration-500
                   group-hover:scale-105
                      "
                   sizes="(max-width:1024px) 100vw, 33vw"
                       />

                 </div>
            </a>
          ))}
        </div>

        {data.cta && (
          <div className="mt-10 flex justify-center">
            <Link
              href={data.cta.href ?? "/src/pages/gallery"}
              className="group inline-flex h-14 items-center justify-center rounded-full bg-[#d61b58] px-6 text-sm font-semibold text-white shadow-xl shadow-[#d61b58]/10 transition hover:bg-[#b01648] whitespace-nowrap"
            >
              {data.cta.label}
              <span className="ml-3 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/15 transition-transform duration-300 group-hover:translate-x-3">
                {renderIcon(data.cta?.icon, "h-4 w-4")}
              </span>
            </Link>
          </div>
        )}
      </div>
      
    </section>
  );
};

export default GallerySection;

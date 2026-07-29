"use client";

import { useEffect, useRef, useState } from "react";
import * as TablerIcons from "@tabler/icons-react";
import { getGalleryData } from "../lib/getData";
import NextImage from "next/image";
import type { GalleryVariant, GalleryImage } from "../types/event";
import type { SVGProps } from "react";

const GallerySection = () => {
  const data = getGalleryData() as GalleryVariant;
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
      className="relative w-full overflow-hidden bg-[#fff5f8]  py-10 sm:py-14 lg:py-16"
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

        {data.categories && data.categories.length > 0 && (
          <div className="mb-10 flex flex-wrap justify-center gap-3 sm:gap-4">
            {(Array.isArray(data.categories) ? data.categories : []).map((category: string, idx: number) => (
              <button
                key={idx}
                type="button"
                className={`rounded-full border px-4 py-2 text-sm font-semibold transition sm:px-5 ${idx === 0 ? "bg-[#d61b58] text-white border-transparent" : "bg-white text-[#d61b58] border border-[#f4d4e1] hover:bg-[#fee4ee]"}`}
              >
                {category}
              </button>
            ))}
          </div>
        )}

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {(data.images ?? []).map((image: GalleryImage, idx: number) => (
            <article
              key={idx}
              className={`overflow-hidden rounded-[2rem] border border-[#f4d4e1] bg-white shadow-[0_25px_80px_-45px_rgba(214,27,88,0.35)] transition duration-700 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'} hover:-translate-y-1 hover:shadow-[0_35px_90px_-45px_rgba(214,27,88,0.35)]`}
              style={{ transitionDelay: `${idx * 100}ms` }}
            >
              <div className="relative h-72 overflow-hidden sm:h-80 group">
                <NextImage
                  src={image.src ?? '/'}
                  alt={image.alt ?? 'Gallery image'}
                  fill
                  className="object-cover transition duration-500 group-hover:scale-105"
                  sizes="(max-width: 1024px) 100vw, 33vw"
                />
              </div>
              <div className="border-t border-[#f3d2df] bg-white px-5 py-5 sm:px-6 sm:py-6">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#fce7f1] text-[#d61b58]">
                    {renderIcon(image.icon ?? "IconSparkles", "h-5 w-5")}
                  </span>
                  <div>
                    <h3 className="text-xl font-semibold text-slate-900">{image.label}</h3>
                    <p className=" text-sm leading-5 text-slate-600">{image.title}</p>
                  </div>
                </div>
                <p className="mt-3 text-sm leading-5 text-slate-600">{image.description}</p>
              </div>
            </article>
          ))}
        </div>

        {data.cta && (
          <div className="mt-10 flex justify-center">
            <button className="group inline-flex h-14 items-center justify-center rounded-full bg-[#d61b58] px-6 text-sm font-semibold text-white shadow-xl shadow-[#d61b58]/10 transition hover:bg-[#b01648] whitespace-nowrap">
              {data.cta.label}
              <span className="ml-3 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/15 transition-transform duration-300 group-hover:translate-x-3">
                {renderIcon(data.cta?.icon, "h-4 w-4")}
              </span>
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default GallerySection;

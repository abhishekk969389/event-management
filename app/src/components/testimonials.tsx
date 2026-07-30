"use client";

import { useEffect, useRef, useState } from "react";
import * as TablerIcons from "@tabler/icons-react";
import { getTestimonialsData } from "../lib/getData";
import type { SVGProps } from "react";
import type { TestimonialVariant, TestimonialItem } from "../types/event";

const renderIcon = (iconName?: string, className: string = "h-5 w-5") => {
  const icons = TablerIcons as unknown as Record<string, React.ComponentType<SVGProps<SVGSVGElement>>>;
  const IconComp = (iconName && icons[iconName]) ?? TablerIcons.IconChevronRight;
  const C = IconComp as React.ComponentType<SVGProps<SVGSVGElement>>;
  return <C className={className} />;
};

const TestimonialsSection = () => {
  const data = getTestimonialsData() as TestimonialVariant;
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement | null>(null);
  const scrollRef = useRef<HTMLDivElement | null>(null);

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

  useEffect(() => {
    const el = scrollRef.current;
    if (!el || typeof window === "undefined") return;

    const mobileQuery = window.matchMedia("(max-width: 639px)");
    if (!mobileQuery.matches) return;

    let direction = 1;
    const interval = window.setInterval(() => {
      if (!el) return;
      const maxScroll = el.scrollWidth - el.clientWidth;
      const nextPosition = el.scrollLeft + el.clientWidth * 0.9 * direction;
      if (nextPosition >= maxScroll) {
        direction = -1;
      } else if (nextPosition <= 0) {
        direction = 1;
      }
      el.scrollBy({ left: el.clientWidth * 0.9 * direction, behavior: "smooth" });
    }, 3000);

    return () => window.clearInterval(interval);
  }, []);

  const prevIcon = data.testimonialNav?.prevIcon ?? "IconChevronLeft";
  const nextIcon = data.testimonialNav?.nextIcon ?? "IconChevronRight";

  return (
    <section ref={sectionRef} className="relative w-full bg-[#F8F7FA] py-10 sm:py-14 lg:py-16">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-6 text-center sm:mb-8">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[#d61b58]">
            {data.pretitle}
          </p>
          <h2 className="mt-2 text-3xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900">
            {data.title}
          </h2>
          {data.desc && (
            <p className="mx-auto mt-1 max-w-2xl text-sm sm:text-base md:text-lg text-slate-600">
              {data.desc}
            </p>
          )}
        </div>

        <div className="relative">
          <div className="hidden sm:absolute right-12 top-0 z-10 flex items-center gap-3 -translate-y-3/2 sm:flex">
            <button
              aria-label="Previous testimonials"
              onClick={() => {
                const el = scrollRef.current;
                if (!el) return;
                el.scrollBy({ left: -el.clientWidth, behavior: "smooth" });
              }}
              className="inline-flex md:h-10 md:w-10 lg:h-12 lg:w-12 items-center justify-center rounded-full bg-[#d61b58] text-white shadow-md hover:bg-[#b01648]"
            >
              {renderIcon(prevIcon, "h-5 w-5 text-white")}
            </button>
            <button
              aria-label="Next testimonials"
              onClick={() => {
                const el = scrollRef.current;
                if (!el) return;
                el.scrollBy({ left: el.clientWidth, behavior: "smooth" });
              }}
              className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#d61b58] text-white shadow-md hover:bg-[#b01648]"
            >
              {renderIcon(nextIcon, "h-5 w-5 text-white")}
            </button>
          </div>

          <div ref={scrollRef} className="no-scrollbar flex gap-8 overflow-x-auto py-2 px-2 scroll-smooth snap-x snap-mandatory touch-pan-x">
            {(data.testimonialItems ?? []).map((item: TestimonialItem, idx: number) => (
              <div
                key={idx}
                className={`flex-shrink-0 w-full sm:w-[calc(50%-1.5rem)] lg:w-[calc(33.333%-1.5rem)] max-w-[95vw] snap-center rounded-[2rem] border border-slate-200 bg-white p-5 shadow-lg shadow-[#d61b58]/10 transition duration-700 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'} hover:-translate-y-1 hover:shadow-xl sm:p-6 lg:p-8`}
                style={{ transitionDelay: `${idx * 100}ms` }}
              >
                <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                  <div className="flex items-center gap-4">
                    <div className="flex md:h-10 md:w-10 lg:h-12 lg:w-12  items-center justify-center rounded-full bg-[#d61b58] md:text-md lg:text-lg font-bold text-white">
                      {item.initials || item.name?.split(" ").map((n) => n[0]).join("")}
                    </div>
                    <div>
                      <p className="text-lg font-semibold text-slate-900">{item.name}</p>
                      <p className="text-sm text-slate-500">{item.role}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1 text-sm font-semibold text-[#d61b58]">
                    {Array.from({ length: Math.round(Number(item.rating ?? "5")) }).map((_, starIdx) => (
                      <span key={starIdx}>★</span>
                    ))}
                  </div>
                </div>

                <p className="text-sm leading-6 text-slate-700">{item.quote}</p>

                {item.address && (
                  <p className="mt-5 text-xs uppercase tracking-[0.2em] text-slate-400">
                    {item.address}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;

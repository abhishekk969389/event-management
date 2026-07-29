"use client";

import { useState } from "react";
import { getFAQData } from "../lib/getData";
import type { FAQVariant, FAQItem } from "../types/event";

const FAQSection = () => {
  const data = getFAQData() as FAQVariant | undefined;
  const [activeIndex, setActiveIndex] = useState<number>(0);

  if (!data) return null;

  const items = data.items ?? [];

  return (
    <section className="w-full bg-white py-12 sm:py-16 lg:py-16">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-6 text-center">
          {data.pretitle && (
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[#d61b58]">
              {data.pretitle}
            </p>
          )}
          {data.title && (
            <h2 className="mt-2 text-3xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900">
              {data.title}
            </h2>
          )}
          {data.description && (
            <p className="mx-auto mt-1 max-w-2xl text-sm sm:text-base md:text-lg text-slate-600 sm:leading-6">
              {data.description}
            </p>
          )}
        </div>

        <div className="space-y-3">
          {items.map((item: FAQItem, index: number) => {
            const isOpen = index === activeIndex;
            return (
              <article
                key={index}
                className={`overflow-hidden rounded-[1.75rem] border border-[#f4c5d4] bg-white shadow-sm transition duration-300 ${
                  isOpen
                    ? "shadow-lg"
                    : "hover:-translate-y-0.5 hover:shadow-xl"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setActiveIndex(isOpen ? -1 : index)}
                  className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left"
                >
                  <span className="text-base sm:text-lg font-semibold text-slate-900">
                    {item.question ?? "Untitled question"}
                  </span>

                  <span
                    className={`text-2xl font-bold text-[#d61b58] transition-transform duration-300 ${
                      isOpen ? "rotate-180" : "rotate-0"
                    }`}
                  >
                    ▾
                  </span>
                </button>

              <div
  className={`overflow-hidden transition-all duration-300 ${
    isOpen ? "max-h-96" : "max-h-0"
  }`}
                >
                  <div className="px-6 pb-6">
    <p className="text-sm leading-5 text-slate-600">
      {item.answer}
    </p>
  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FAQSection;

"use client";

import { useState } from "react";
import Image from "next/image";
import type { GalleryVariant } from "../../../types/event";

export default function GallerySection({ data }: { data: GalleryVariant }) {
  const tabs = data.tabs ?? [
    "Weddings",
    "Corporate",
    "Business",
    "Entertainment",
  ];
  const [selectedTab, setSelectedTab] = useState<string>(tabs[0] ?? "Weddings");
  const cards = data.cards ?? [];
  const selectedTabKey = selectedTab.toLowerCase();
  const filteredCards = cards.filter(
    (card) =>
      card.subtitle?.toLowerCase() === selectedTabKey ||
      card.badge?.toLowerCase() === selectedTabKey,
  );

  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-8 md:mt-10 lg:mt-14">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-wrap justify-center gap-3 text-center">
          {tabs.map((tab, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setSelectedTab(tab)}
              className={`rounded-full border px-3 py-2 text-sm font-semibold transition ${tab === selectedTab
                ? "border-[#d61b58] bg-[#fce7ef] text-[#b01648] shadow-md shadow-[#d61b58]/20"
                : "border-[#d61b58] text-[#d61b58] hover:bg-[#fce7ef]"
                }`}
            >
              {tab}
            </button>
          ))}
        </div>

       <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 content-start">
          {filteredCards.length === 0 ? (
            <div className="sm:col-span-2 lg:col-span-3 rounded-[2rem] border border-[#f4d4e1] bg-white p-10 text-center text-slate-600 shadow-[0_20px_60px_-35px_rgba(214,27,88,0.12)]">
              No gallery items found for {selectedTab}. Please choose another
              category.
            </div>
          ) : (
            filteredCards.map((card, idx) => (
              <a
                key={idx}
                href={`/src/pages/gallery/preview?type=mainpage&category=${selectedTabKey}&index=${idx}`}
                target="_blank"
                rel="noreferrer"
                aria-label={card.title ?? card.subtitle ?? "Gallery image"}
                className="group overflow-hidden rounded-[2rem] border border-[#f4d4e1] bg-white shadow-[0_20px_60px_-35px_rgba(214,27,88,0.18)] transition hover:-translate-y-1 hover:shadow-[0_30px_80px_-35px_rgba(214,27,88,0.25)]"
              >
                <div className="relative h-64 overflow-hidden sm:h-72">
                  {card.image ? (
                    <Image
                      src={card.image}
                      alt={
                        card.title ?? card.subtitle ?? "Gallery card image"
                      }
                      fill
                      className="object-cover transition duration-500 group-hover:scale-105"
                      sizes="(max-width: 1024px) 100vw, 33vw"
                    />
                  ) : null}
                </div>
              </a>
            ))
          )}
        </div>
      </div>
    </section>
  );
}

"use client";

import { useState } from "react";
import Image from "next/image";
import { getGalleryData } from "../src/lib/getData";

export default function GalleryPage() {
  const data = getGalleryData();
  if (!data) {
    return (
      <main className="min-h-screen bg-[#fffafc] font-sans text-slate-800">
        <section className="mx-auto max-w-7xl px-4 py-20 text-center sm:px-6 lg:px-8">
          <h1 className="text-3xl font-bold text-slate-900">
            Gallery data unavailable
          </h1>
          <p className="mt-4 text-slate-600">
            Please check the gallery JSON configuration.
          </p>
        </section>
      </main>
    );
  }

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
    <main className="min-h-screen bg-[#fffafc] font-sans text-slate-800">
      <section
        className="relative w-full overflow-hidden py-20"
        style={
          data.backgroundImage
            ? {
                backgroundImage: `url(${data.backgroundImage})`,
                backgroundSize: "cover",
                backgroundPosition: "center center",
                backgroundRepeat: "no-repeat",
              }
            : undefined
        }
      >
        <div className="absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-black/50" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/10 to-[#111111]/10 backdrop-blur-sm" />
        </div>
        <div className="relative mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-white sm:text-3xl md:text-4xl lg:text-5xl">
            {data.title}
          </h1>
          {data.subtitle && (
            <p className="mt-2 text-slate-200 sm:text-xl md:text-2xl font-medium">
              {data.subtitle}
            </p>
          )}
          {data.description && (
            <p className="mx-auto mt-4 max-w-2xl text-base leading-8 text-slate-200 sm:text-lg">
              {data.description}
            </p>
          )}
        </div>
      </section>

      <section className="bg-[#fffafc] px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-wrap justify-center gap-3 text-center">
            {tabs.map((tab, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setSelectedTab(tab)}
                className={`rounded-full border px-3 py-2 text-sm font-semibold transition ${
                  tab === selectedTab
                    ? "border-[#d61b58] bg-[#fce7ef] text-[#b01648] shadow-md shadow-[#d61b58]/20"
                    : "border-[#d61b58] text-[#d61b58] hover:bg-[#fce7ef]"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filteredCards.length === 0 ? (
              <div className="sm:col-span-2 lg:col-span-3 rounded-[2rem] border border-[#f4d4e1] bg-white p-10 text-center text-slate-600 shadow-[0_20px_60px_-35px_rgba(214,27,88,0.12)]">
                No gallery items found for {selectedTab}. Please choose another
                category.
              </div>
            ) : (
              filteredCards.map((card, idx) => (
                <a
                  key={idx}
                  href={card.image ?? card.href ?? "#"}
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
    </main>
  );
}

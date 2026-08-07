"use client";

import { getGalleryData } from "../../lib/getData";
import type { GalleryVariant } from "../../types/event";
import Banner from "../../ui/banner";
import GallerySection from "../../components/layout/gallery/GallerySection";

export default function GalleryPage() {
  const data = getGalleryData() as GalleryVariant;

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

  return (
    <main className="min-h-screen bg-[#fffafc] font-sans text-slate-800">
      <Banner data={data} />
      <GallerySection data={data} />
    </main>
  );
}

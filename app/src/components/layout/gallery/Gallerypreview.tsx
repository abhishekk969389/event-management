"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { IconChevronLeft, IconChevronRight, IconX } from "@tabler/icons-react";
import type { GalleryVariant } from "../../../types/event";

interface GalleryPreviewProps {
  data: GalleryVariant;
  type: string;
  category: string;
  initialIndex: number;
}

export default function GalleryPreview({
  data,
  type,
  category,
  initialIndex,
}: GalleryPreviewProps) {
  const [currentIndex, setCurrentIndex] = useState(initialIndex);

  useEffect(() => {
    setCurrentIndex(initialIndex);
  }, [initialIndex]);

  // Retrieve correct images list from JSON configuration
  let imagesList: string[] = [];
  if (type === "homepage") {
    imagesList = (data.images ?? []).map((img) => img.src ?? "").filter(Boolean);
  } else {
    const cards = data.cards ?? [];
    const selectedCategory = category.toLowerCase();
    const filtered = cards.filter(
      (card) =>
        !selectedCategory ||
        card.subtitle?.toLowerCase() === selectedCategory ||
        card.badge?.toLowerCase() === selectedCategory
    );
    imagesList = filtered.map((card) => card.image ?? "").filter(Boolean);
  }

  if (imagesList.length === 0) {
    return (
      <div className="fixed inset-0 w-screen h-screen flex items-center justify-center bg-slate-950 text-white font-sans z-[9999]">
        <div className="text-center p-6">
          <h2 className="text-2xl font-bold mb-4">
            {data.noImagesLabel ?? "No images found in this gallery category"}
          </h2>
          <button
            onClick={() => window.close()}
            className="px-6 py-2.5 bg-[#d61b58] hover:bg-[#b01648] text-white rounded-full font-bold transition-all cursor-pointer"
          >
            {data.closeButtonLabel ?? "Close Tab"}
          </button>
        </div>
      </div>
    );
  }

  const activeIndex = ((currentIndex % imagesList.length) + imagesList.length) % imagesList.length;
  const currentImageSrc = imagesList[activeIndex];

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + imagesList.length) % imagesList.length);
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % imagesList.length);
  };

  return (
    <div className="fixed inset-0 w-screen h-screen bg-[#030712]/95 sm:bg-[#030712] flex items-center justify-center z-[9999] overflow-hidden select-none">
      {/* Global CSS Inject to Hide Site Header and Footer */}
      <style dangerouslySetInnerHTML={{ __html: `
        header, footer, div:has(> footer), .w-full.bg-white.pt-10 {
          display: none !important;
        }
      `}} />

      {/* Top Right Close Button */}
      <button
        onClick={() => window.close()}
        className="absolute top-6 right-6 z-50 flex h-12 w-12 items-center justify-center rounded-full bg-white/5 border border-white/10 hover:bg-white/10 text-white transition-all duration-200 cursor-pointer shadow-lg hover:scale-105 active:scale-95"
        title={data.closeAriaLabel ?? "Close Preview"}
      >
        <IconX className="h-5 w-5" />
      </button>

      {/* Left Arrow Button */}
      <button
        onClick={handlePrev}
        className="absolute left-6 z-50 flex h-12 w-12 items-center justify-center rounded-full bg-white/5 border border-white/10 hover:bg-white/10 text-white transition-all duration-200 cursor-pointer shadow-lg hover:scale-105 active:scale-95"
        aria-label={data.prevAriaLabel ?? "Previous Image"}
      >
        <IconChevronLeft className="h-5 w-5" />
      </button>

      {/* Centered Image Container */}
      <div className="relative w-full max-w-4xl h-[85vh] px-4 flex items-center justify-center">
        <div className="relative w-full h-full">
          <Image
            src={currentImageSrc}
            alt={`Gallery Preview Image ${activeIndex + 1}`}
            fill
            className="object-contain"
            priority
            sizes="(max-width: 1280px) 100vw, 1280px"
          />
        </div>
      </div>

      {/* Right Arrow Button */}
      <button
        onClick={handleNext}
        className="absolute right-6 z-50 flex h-12 w-12 items-center justify-center rounded-full bg-white/5 border border-white/10 hover:bg-white/10 text-white transition-all duration-200 cursor-pointer shadow-lg hover:scale-105 active:scale-95"
        aria-label={data.nextAriaLabel ?? "Next Image"}
      >
        <IconChevronRight className="h-5 w-5" />
      </button>
    </div>
  );
}

'use client';
import { useEffect, useMemo, useState } from 'react';
import { getBannerData } from '../../lib/getData';
import Link from 'next/link';
import Image from 'next/image';
import type { BannerVariant, BannerSlide, Button } from '../../types/event';

const Banner = () => {
  const data = getBannerData() as BannerVariant;

  type Slide = BannerSlide & { secondButton?: Button };

  const slides = useMemo<Slide[]>(() => {
    if (Array.isArray(data.bannerSlides) && data.bannerSlides.length > 0) {
      return data.bannerSlides.map((slide: BannerSlide) => ({
        image: slide.image ?? data.backgroundImage,
        alt: slide.alt ?? data.backgroundImageTitle ?? 'Banner slide',
        title: slide.title ?? data.title,
        desc: slide.desc ?? data.desc,
        button: slide.button ?? data.buttons?.[0],
        secondButton: data.buttons?.[1],
      }));
    }

    return [
      {
        image: data.backgroundImage,
        alt: data.backgroundImageTitle ?? 'Background',
        title: data.title,
        desc: data.desc,
        button: data.buttons?.[0],
        secondButton: data.buttons?.[1],
      },
    ];
  }, [data]);

  const [activeIndex, setActiveIndex] = useState(0);
  const [prevIndex, setPrevIndex] = useState<number | null>(null);

  useEffect(() => {
    if (slides.length <= 1) return undefined;

    const interval = window.setInterval(() => {
      setActiveIndex((current) => {
        setPrevIndex(current);
        return (current + 1) % slides.length;
      });
    }, 5000);

    return () => window.clearInterval(interval);
  }, [slides.length]);

  const activeSlide = slides[activeIndex] || slides[0];

  return (
    <div className="relative w-full min-h-[80vh] flex items-center justify-center overflow-hidden font-sans">
      {slides.map((slide: Slide, index: number) => {
        const base = 'absolute inset-0 transition-transform transition-opacity duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform';
        const positionClass =
          index === activeIndex
            ? 'translate-x-0 opacity-100 z-20'
            : index === prevIndex
            ? '-translate-x-full opacity-0 z-20'
            : 'translate-x-full opacity-0 z-0';

        return (
          <div
            key={index}
            className={`${base} ${positionClass}`}
            aria-hidden={index !== activeIndex}
          >
            {slide.image && (
              <Image
                src={slide.image}
                alt={slide.alt ?? 'Banner slide'}
                fill
                className="object-cover"
                sizes="100vw"
                priority={index === 0}
              />
            )}
          </div>
        );
      })}

      <div className="absolute inset-0 z-20 bg-gradient-to-b from-black/40 via-black/10 to-black/60" />

      <div className="relative z-30 w-full max-w-7xl mx-auto px-6 lg:px-8 py-24 flex items-center">
        <div className="max-w-3xl text-white space-y-3">
          {data.pretitle && (
            <div className="inline-flex items-center gap-3 bg-white/15 border border-white/25 px-4 py-1.5 rounded-full shadow-sm backdrop-blur-sm">
              <span className="w-2 h-2 rounded-full bg-[#ff4d7e] animate-pulse" />
              <span className="text-sm font-bold tracking-widest uppercase text-white/90">
                {data.pretitle}
              </span>
            </div>
          )}

          {activeSlide.title && (
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black tracking-tight sm:leading-[1.04] md:leading-[1.02]">
              {activeSlide.title}
            </h1>
          )}

          {activeSlide.desc && (
            <p className="text-base sm:text-lg md:text-xl lg:text-xl text-white max-w-2xl font-normal leading">
              {activeSlide.desc}
            </p>
          )}

          <div className="pt-3 flex flex-wrap items-center gap-3">
            {(() => {
              const primaryBtn = activeSlide.button ?? data.buttons?.[0];
              return primaryBtn ? (
                <Link href={primaryBtn.href ?? '#'}>
                  <button className="rounded-[20px] cursor-pointer bg-[#ff2d70] px-4 py-2 text-sm sm:px-6 sm:py-3 sm:text-base md:px-8 md:py-3 md:text-base font-semibold shadow-lg shadow-[#ff2d70]/30 transition hover:bg-[#d61b58]">
                    {primaryBtn.label}
                  </button>
                </Link>
              ) : null;
            })()}

            {(() => {
              const secondaryBtn = activeSlide.secondButton ?? data.buttons?.[1];
              return secondaryBtn ? (
                <Link href={secondaryBtn.href ?? '#'}>
                  <button className="rounded-[20px] cursor-pointer  bg-white text-black px-4 py-2 text-sm sm:px-6 sm:py-3 sm:text-base md:px-8 md:py-3 md:text-base font-semibold transition hover:bg-[#ff2d70] hover:text-[#FFFFFF]">
                    {secondaryBtn.label}
                  </button>
                </Link>
              ) : null;
            })()}
          </div>

          {slides.length > 1 && (
            <div className="flex items-center gap-2 pt-6">
              {slides.map((_slide: Slide, dotIndex: number) => (
                <button
                  key={dotIndex}
                  type="button"
                  onClick={() => setActiveIndex(dotIndex)}
                  className={`h-2 w-8  rounded-full transition-all cursor-pointer duration-300 ${
                    dotIndex === activeIndex ? 'bg-white' : 'bg-white/40 hover:bg-white/70'
                  }`}
                  aria-label={`Go to slide ${dotIndex + 1}`}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Banner;

"use client";

import Image from "next/image";
import Link from "next/link";
import { 
  Heart, 
  Calendar, 
  MapPin, 
  Presentation, 
  Users, 
  Award, 
  Smile, 
  Music, 
  ChefHat, 
  Sparkles, 
  Shield, 
  Ticket, 
  Check 
} from "lucide-react";
import type { EventDetailVariant } from "../../../types/event";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Heart,
  Calendar,
  MapPin,
  Presentation,
  Users,
  Award,
  Smile,
  Music,
  ChefHat,
  Sparkles,
  Shield,
  Ticket
};

export default function CategoryDetailSection({ data }: { data: EventDetailVariant }) {
  return (
    <div className="bg-zinc-50 font-sans text-slate-800 mt-8 md:mt-10 lg:mt-14">
      {/* 1. Header & Intro Section */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1fr_1fr] items-center">
          {/* Left Column: Image */}
          {data.heroImage && (
            <div className="relative h-[300px] sm:h-[450px] w-full overflow-hidden rounded-[2rem] border border-[#f4d4e1] bg-white p-3 shadow-[0_24px_80px_-40px_rgba(214,27,88,0.25)]">
              <div className="relative h-full w-full overflow-hidden rounded-[1.5rem]">
                <Image
                  src={data.heroImage}
                  alt={data.title ?? "Event category illustration"}
                  fill
                  className="object-cover transition duration-700 hover:scale-105"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  priority
                />
              </div>
            </div>
          )}

          {/* Right Column: Title and details */}
          <div className="space-y-6">
            <p className="text-md leading-6 text-slate-600">
              {data.introDescription ?? data.description}
            </p>

            {/* Dynamic Features List */}
            {data.features && data.features.length > 0 && (
              <div className="mt-4 space-y-2 pt-6">
      
                <div className="grid gap-4 sm:grid-cols-2">
                  {data.features.map((feat, index) => {
                    const IconComponent = feat.icon ? iconMap[feat.icon] : null;
                    return (
                      <div key={index} className="flex gap-4 rounded-2xl border border-[#f4d4e1] bg-white p-4 transition duration-200 hover:-translate-y-0.5 hover:shadow-sm">
                        {IconComponent && (
                          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#fee4ee] text-[#d61b58]">
                            <IconComponent className="h-5 w-5" />
                          </div>
                        )}
                        <div>
                          <h5 className="font-semibold text-slate-900 text-sm sm:text-base">{feat.title}</h5>
                          <p className="mt-1 text-xs sm:text-sm text-slate-500 leading-snug">{feat.description}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 2. Packages / Pricing Section */}
      {data.packages && data.packages.length > 0 && (
        <section className="mx-auto max-w-7xl px-4 mt-8 md:mt-10 lg:mt-14 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h3 className="text-2xl font-extrabold text-slate-900 sm:text-3xl lg:text-4xl">
              {data.packagesTitle ?? "Explore Our Packages"}
            </h3>
            {data.packagesDescription && (
              <p className="mt-2 text-slate-600">
                {data.packagesDescription}
              </p>
            )}
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 items-stretch justify-center">
            {data.packages.map((pkg, index) => {
              const isPopular = index === 1; // Middle package is popular
              return (
                <div
                  key={index}
                  className={`relative flex flex-col justify-between rounded-[2rem] border p-6 sm:p-8 transition duration-300 ${
                    isPopular
                      ? "border-[#d61b58] bg-gradient-to-b from-[#fffafc] via-white to-[#fff8fb] shadow-[0_24px_80px_-30px_rgba(214,27,88,0.35)] lg:scale-105 z-10"
                      : "border-[#e2cbd3] bg-white shadow-sm hover:shadow-md"
                  }`}
                >
                  {isPopular && (
                    <span className="absolute -top-3 right-6 rounded-full bg-[#d61b58] px-4 py-1 text-xs font-semibold uppercase tracking-wider text-white">
                      Popular
                    </span>
                  )}

                  <div>
                    <h4 className="text-xl font-bold text-slate-900 sm:text-2xl">{pkg.name}</h4>
                    <p className="mt-2 text-xs sm:text-sm text-slate-500 min-h-[40px]">{pkg.description}</p>
                    
                    {/* Price */}
                    <div className="mt-6 flex items-baseline">
                      <span className="text-3xl font-extrabold text-slate-900 sm:text-4xl">{pkg.price}</span>
                      <span className="ml-1 text-sm text-slate-500">/ starting</span>
                    </div>

                    {/* Features list */}
                    {pkg.features && (
                      <ul className="mt-6 space-y-4 border-t border-[#f4d4e1] pt-6">
                        {pkg.features.map((feat, fIdx) => (
                          <li key={fIdx} className="flex items-start gap-3 text-sm text-slate-600">
                            <Check className="h-5 w-5 shrink-0 text-[#d61b58]" />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  <div className="mt-8">
                    <Link
                      href={`/src/pages/contact?subject=Book ${pkg.name} for ${data.title}`}
                      className={`block w-full text-center rounded-xl py-3 text-sm font-semibold tracking-wide transition duration-200 ${
                        isPopular
                          ? "bg-[#d61b58] text-white hover:bg-[#b01648] shadow-md shadow-[#d61b58]/20"
                          : "bg-slate-50 border border-[#e2cbd3] text-[#d61b58] hover:bg-[#fee4ee] hover:border-[#d61b58]"
                      }`}
                    >
                      Book Package
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* 3. Bottom CTA Section */}
      <section className="mx-auto max-w-7xl px-4 mt-8 md:mt-10 lg:mt-14 sm:px-6 lg:px-8">
        <div className="rounded-[2.5rem] bg-gradient-to-br from-[#d61b58] to-[#990a38] p-8 text-center text-white shadow-xl sm:p-12 lg:p-16">
          <h3 className="text-2xl font-bold sm:text-3xl lg:text-4xl">Have a unique request?</h3>
          <p className="mx-auto mt-4 max-w-2xl text-slate-200 text-sm sm:text-base leading-relaxed">
            Let us design a custom experience for you from scratch. Tell us about your vision, attendees, and goals, and we will send you a tailored proposal.
          </p>
          <div className="mt-8 flex justify-center">
            <Link
              href="/src/pages/contact"
              className="rounded-[20px] bg-white px-8 py-3 text-sm font-bold text-[#d61b58] transition duration-200 hover:bg-[#fee4ee] hover:scale-105 shadow-lg"
            >
              Contact Our Planners
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

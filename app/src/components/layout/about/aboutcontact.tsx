"use client";

import { AboutUsPageVariant } from "@/app/src/types/event";
import * as TablerIcons from "@tabler/icons-react";
import type { SVGProps } from "react";

const renderIcon = (iconName: string | undefined, className: string) => {
  const icons =
    TablerIcons as unknown as Record<
      string,
      React.ComponentType<SVGProps<SVGSVGElement>>
    >;

  const IconComp = (iconName && icons[iconName]) ?? TablerIcons.IconSparkles;
  const C = IconComp as React.ComponentType<SVGProps<SVGSVGElement>>;

  return <C className={className} />;
};

interface Props {
  data?: AboutUsPageVariant;
}

export default function CtaSection({ data }: Props) {
  if (!data) return null;

  return (
    <section className="mt-8 md:mt-10 lg:mt-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-[2rem] bg-gradient-to-r from-[#d61b58] to-[#f04a84] px-6 py-10 sm:px-10 lg:px-14">
          <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            {/* Left Content */}
            <div className="max-w-3xl">
              {data.cta?.pretitle && (
                <p className="text-sm font-bold uppercase tracking-[0.35em] text-white">
                  {data.cta.pretitle}
                </p>
              )}

              <h2 className="mt-3 text-3xl font-extrabold leading-tight text-white sm:text-4xl lg:text-4xl">
                {data.cta?.title}
              </h2>

              {data.cta?.description && (
                <p className="mt-4 max-w-2xl text-base leading-6 text-slate-200">
                  {data.cta.description}
                </p>
              )}
            </div>

            {/* Right Button */}
            {data.cta?.button && (
              <a
                href={data.cta.button.href}
                className="group inline-flex h-14 shrink-0 items-center justify-center rounded-full bg-white px-7 text-base font-semibold text-[#d61b58] transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-[#d61b58]/40"
              >
                <span>{data.cta.button.label}</span>

                <span className="ml-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/15 transition-transform duration-300 group-hover:translate-x-1">
                  {renderIcon(data.cta.button.icon, "h-5 w-5")}
                </span>
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
"use client";

import Link from "next/link";
import { getTermsConditionData } from "../src/lib/getData";
import type { TermsConditionVariant } from "../src/types/event";

export default function TermsConditionPage() {
  const data = getTermsConditionData() as TermsConditionVariant;

  if (!data) {
    return (
      <main className="min-h-screen font-sans text-slate-800">
        <section className="mx-auto max-w-7xl px-4 py-20 text-center">
          <h1 className="text-3xl font-bold text-slate-900">
            Terms & Conditions data unavailable
          </h1>
        </section>
      </main>
    );
  }

  return (
    <main className="min-h-screen font-sans">
      {/* Hero */}
      <section
        className="relative overflow-hidden py-22"
        style={{
          backgroundImage: `url(${data.hero.backgroundImage})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="relative z-10 mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-3xl md:text-4xl lg:text-5xl">
            {data.hero.title}
          </h1>

          <p className="mt-2 text-slate-200 sm:text-xl md:text-2xl font-medium">
            {data.hero.subtitle}
          </p>
          {data.breadcrumb && (
            <nav aria-label="Breadcrumb" className="mt-4">
              <ol className="flex items-center justify-center text-sm">
                {data.breadcrumb.map((item, index) => {
                  const isLast = index === data.breadcrumb!.length - 1;

                  return (
                    <li key={index} className="flex items-center">
                      {isLast ? (
                        <span className="font-semibold text-white">
                          {item.label}
                        </span>
                      ) : (
                        <Link
                          href={item.href ?? "#"}
                          className="text-slate-200 hover:text-pink-300 transition"
                        >
                          {item.label}
                        </Link>
                      )}

                      {!isLast && (
                        <span className="mx-2 text-pink-300">|</span>
                      )}
                    </li>
                  );
                })}
              </ol>
            </nav>
          )}
        </div>
      </section>

      {/* Terms Sections */}
      <section className="mx-auto bg-white  max-w-7xl px-4 pt-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl space-y-10">
          {data.sections.map((section, index) => (
            <div
              key={index}
              className="rounded-[2rem] border border-[#f4d4e1] bg-white p-8 shadow-[0_30px_90px_-45px_rgba(214,27,88,0.25)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_35px_100px_-40px_rgba(214,27,88,0.35)]"
            >
              <div className="mb-6 flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#fde8f2] text-[#d61b58]">
                  <svg
                    className="h-6 w-6"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M9 12l2 2 4-4" />
                    <circle cx="12" cy="12" r="9" />
                  </svg>
                </div>

                <h2 className="text-2xl font-bold text-slate-900">
                  {section.title}
                </h2>
              </div>

              <ul className="space-y-1">
                {section.content.map((item, i) => (
                  <li key={i} className="flex gap-4">
                    <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-[#d61b58]" />

                    <p className="text-sm sm:text-base text-slate-500">
                      {item}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
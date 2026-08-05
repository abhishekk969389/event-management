"use client";
import { useEffect, useRef, useState } from "react";
import { getContactData } from "../lib/getData";
import type { ContactVariant } from "../types/event";

const ContactSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement | null>(null);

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
      { threshold: 0.2 }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  const data = getContactData() as ContactVariant;
  const leftContent = data.leftContent ?? {
    badge: "",
    title: "",
    description: "",
    features: [],
    cta: { label: "", href: "/contact" },
    hours: "",
  };

  return (
    <section ref={sectionRef} id="contact" className="w-full scroll-mt-24 bg-white py-10 sm:py-14 lg:py-16">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-6 text-center sm:mb-8">
          <p className="text-sm font-semibold uppercase tracking-[0.32em] text-[#d61b58]">
            {data.pretitle}
          </p>
          <h2 className="mt-2 text-3xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900">
            {data.title}
          </h2>
          {data.description && (
            <p className="mx-auto mt-1 max-w-2xl text-sm sm:text-base md:text-lg text-slate-600 sm:leading-6">
              {data.description}
            </p>
          )}
        </div>

        <div className="grid gap-8 lg:grid-cols-[0.95fr_1.35fr] xl:grid-cols-[0.9fr_1.4fr]">
          <div
            className={`relative overflow-hidden rounded-4xl border border-[#f4d4e1] bg-white p-8 shadow-[0_35px_90px_-45px_rgba(214,27,88,0.25)] transition duration-700 ${isVisible
              ? "translate-y-0 opacity-100"
              : "translate-y-10 opacity-0"
              }`}
          >
            {/* Decorative Line */}
            <div className="absolute right-0 top-8 opacity-20">
              <svg
                width="220"
                height="120"
                viewBox="0 0 220 120"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M0 90C40 90 40 20 80 20C120 20 120 110 160 110C190 110 200 70 220 70"
                  stroke="#d61b58"
                  strokeWidth="2"
                  strokeDasharray="6 6"
                />
              </svg>
            </div>

            <div className="relative z-10">


              {/* Badge */}
              <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#d61b58]">
                {leftContent.badge}
              </p>

              {/* Title */}
              <h2 className="mt-2 text-3xl font-black leading-none text-slate-900">
                {(leftContent.title ?? "").split("\n").map((line, index) => (
                  <span
                    key={index}
                    className={index === 1 ? "block text-[#d61b58]" : "block"}
                  >
                    {line}
                  </span>
                ))}
              </h2>

              {/* Description */}
              <p className="mt-3 text-[17px] leading-6 text-slate-600">
                {leftContent.description}
              </p>

              {/* Features */}
              <div className="mt-8 space-y-6">
                {(leftContent.features ?? []).map((feature, index) => (
                  <div key={index} className="flex gap-4">
                    <div className="flex h-10 w-10  shrink-0 items-center justify-center rounded-full bg-[#fde8f2] text-[#d61b58]">
                      {feature.icon === "shield" && (
                        <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M12 2L4 5v6c0 5.5 3.8 10.7 8 12 4.2-1.3 8-6.5 8-12V5l-8-3z" />
                        </svg>
                      )}

                      {feature.icon === "users" && (
                        <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M16 11a4 4 0 10-4-4 4 4 0 004 4zm-8 1a3 3 0 100-6 3 3 0 000 6zm0 2c-2.7 0-8 1.3-8 4v2h10v-2c0-1.3.6-2.5 1.7-3.4A14 14 0 008 14zm8 0c-2.7 0-8 1.3-8 4v2h16v-2c0-2.7-5.3-4-8-4z" />
                        </svg>
                      )}
                    </div>

                    <div>
                      <h4 className="text-lg font-bold text-slate-900">
                        {feature.title}
                      </h4>
                      <p className="text-slate-600">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* CTA */}

              {leftContent.cta && (
                <a
                  href={leftContent.cta.href ?? "/contact"}
                  className="group mt-6 mx-auto flex h-12 w-52 items-center justify-center rounded-full bg-[#d61b58] px-5 text-md font-bold text-white transition hover:bg-[#b01648]"
                >
                  <span>{leftContent.cta.label}</span>

                  <span className="ml-2 flex h-9 w-9 items-center justify-center rounded-full bg-white/20 transition-transform duration-300 group-hover:translate-x-3">
                    →
                  </span>
                </a>
              )}
            </div>

          </div>

          <div className={`rounded-4xl border border-[#f4d4e1] bg-white p-6 shadow-[0_35px_90px_-45px_rgba(214,27,88,0.25)] sm:p-8 transition duration-700 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
            <form className="space-y-6">
              <div className="grid gap-6 sm:grid-cols-2">
                <input
                  type="text"
                  placeholder={data.form?.namePlaceholder ?? ''}
                  className="h-14 w-full rounded-3xl border border-[#f3d2df] bg-[#fff5f9] px-4 text-sm text-slate-700 outline-none placeholder:text-slate-400 focus:border-[#d61b58] focus:ring-2 focus:ring-[#d61b58]/10 sm:px-5"
                />
                <input
                  type="email"
                  placeholder={data.form?.emailPlaceholder ?? ''}
                  className="h-14 w-full rounded-3xl border border-[#f3d2df] bg-[#fff5f9] px-4 text-sm text-slate-700 outline-none placeholder:text-slate-400 focus:border-[#d61b58] focus:ring-2 focus:ring-[#d61b58]/10 sm:px-5"
                />
              </div>

              <input
                type="text"
                placeholder={data.form?.subjectPlaceholder ?? ''}
                className="h-14 w-full rounded-3xl border border-[#f3d2df] bg-[#fff5f9] px-4 text-sm text-slate-700 outline-none placeholder:text-slate-400 focus:border-[#d61b58] focus:ring-2 focus:ring-[#d61b58]/10 sm:px-5"
              />

              <textarea
                rows={4}
                placeholder={data.form?.messagePlaceholder ?? ''}
                className="w-full rounded-3xl border border-[#f3d2df] bg-[#fff5f9] px-4 py-4 text-sm text-slate-700 outline-none placeholder:text-slate-400 focus:border-[#d61b58] focus:ring-2 focus:ring-[#d61b58]/10 sm:px-5"
              />

              <div className="pt-2">
                <button
                  type="button"
                  className="flex mx-auto cursor-pointer h-12 w-58 items-center justify-center gap-3 rounded-3xl bg-[#d61b58] px-8 text-sm font-semibold text-white transition hover:bg-[#b01648]"
                >
                  {data.form?.buttonLabel}
                  {data.form?.buttonIcon === "send" && (
                    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M22 2 11 13" />
                      <path d="M22 2 15 22 11 13 2 9 22 2Z" />
                    </svg>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>

  );
};

export default ContactSection;

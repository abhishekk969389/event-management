"use client";
import { useEffect, useRef, useState } from "react";
import { getContactData } from "../lib/getData";
import type { ContactVariant, ContactItem } from "../types/event";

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
          <div className={`rounded-[2rem] border border-[#f4d4e1] bg-white p-6 shadow-[0_35px_90px_-45px_rgba(214,27,88,0.25)] sm:p-8 transition duration-700 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
            <div className="space-y-6">
              {(data.contactItems ?? []).map((item: ContactItem, idx: number) => (
                <div
                  key={idx}
                  className={`flex gap-5 ${idx < (data.contactItems?.length ?? 0) - 1 ? "border-b border-[#fae0ec] pb-5" : ""}`}
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-3xl bg-[#fde8f2] text-[#d61b58]">
                    {item.icon === "location" && (
                      <svg viewBox="0 0 24 24" className="h-6 w-6" fill="currentColor">
                        <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5S10.62 6.5 12 6.5s2.5 1.12 2.5 2.5S13.38 11.5 12 11.5z" />
                      </svg>
                    )}
                    {item.icon === "phone" && (
                      <svg viewBox="0 0 24 24" className="h-6 w-6" fill="currentColor">
                        <path d="M6.62 10.79a15.054 15.054 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.05-.24 11.05 11.05 0 0 0 3.47.56 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.07 21 3 13.93 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.19.2 2.35.56 3.47a1 1 0 0 1-.24 1.05l-2.2 2.27z" />
                      </svg>
                    )}
                    {item.icon === "email" && (
                      <svg viewBox="0 0 24 24" className="h-6 w-6" fill="currentColor">
                        <path d="M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zm0 4.23l-8 4.99-8-4.99V6.5l8 4.99 8-4.99v1.73z" />
                      </svg>
                    )}
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.1em] text-[#d61b58]">
                      {item.label}
                    </p>
                    <p className="mt-2 text-sm leading-5 text-slate-700 whitespace-pre-line">
                      {item.value}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className={`rounded-[2rem] border border-[#f4d4e1] bg-white p-6 shadow-[0_35px_90px_-45px_rgba(214,27,88,0.25)] sm:p-8 transition duration-700 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
            <form className="space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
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
                className="w-full rounded-[1.5rem] border border-[#f3d2df] bg-[#fff5f9] px-4 py-4 text-sm text-slate-700 outline-none placeholder:text-slate-400 focus:border-[#d61b58] focus:ring-2 focus:ring-[#d61b58]/10 sm:px-5"
              />

              <div className="pt-2">
                <button
                  type="button"
                  className="inline-flex h-14 w-full items-center justify-center gap-3 rounded-3xl bg-[#d61b58] px-8 text-sm font-semibold text-white transition hover:bg-[#b01648]"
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

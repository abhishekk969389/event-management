"use client";

import { useState } from "react";
import type { ContactItem, ContactVariant, FAQItem, FAQVariant, SupportVariant } from "../../../types/event";

interface SupportSectionProps {
  supportData: SupportVariant;
  faqData: FAQVariant | undefined;
  contactData: ContactVariant;
}

export default function SupportSection({
  supportData,
  faqData,
  contactData,
}: SupportSectionProps) {
  const [activeFaq, setActiveFaq] = useState(0);

  return (
    <section id="faq" className="mx-auto max-w-7xl px-4 mt-8 md:mt-10 lg:mt-14 sm:px-6 lg:px-8 ">
      <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
        <div className="rounded-[2rem] border border-[#f4d4e1] bg-white p-8 shadow-[0_30px_90px_-45px_rgba(214,27,88,0.25)] sm:p-10">
          <p className="text-sm font-semibold uppercase tracking-[0.32em] text-[#d61b58]">Contact</p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900">Need a quick response?</h2>
          <p className="mt-3 text-sm leading-7 text-slate-600">
            {contactData.description ?? "Our team is ready to help with any venue, timing, styling, or guest experience question."}
          </p>

          <div className="mt-8 space-y-5">
            {(contactData.contactItems ?? []).map((item: ContactItem, index: number) => (
              <div key={`${item.label}-${index}`} className="rounded-[1.25rem] border border-[#f8dce6] bg-[#fff8fb] p-4">
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#d61b58]">{item.label}</p>
                <p className="mt-2 whitespace-pre-line text-sm leading-7 text-slate-700">{item.value}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-[2rem] border border-[#f4d4e1] bg-white p-8 shadow-[0_30px_90px_-45px_rgba(214,27,88,0.25)] sm:p-10">
          <div className="">
            <p className="text-sm font-semibold uppercase tracking-[0.32em] text-[#d61b58]">FAQ</p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900">Common questions</h2>
          </div>

          <div className="space-y-3 mt-6">
            {(faqData?.items ?? []).map((item: FAQItem, index: number) => {
              const isOpen = index === activeFaq;
              return (
                <article key={`${item.question}-${index}`} className="overflow-hidden rounded-[1.25rem] border border-[#f4d4e1] bg-[#fffdfd]">
                  <button
                    type="button"
                    onClick={() => setActiveFaq(isOpen ? -1 : index)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                  >
                    <span className="text-sm font-semibold text-slate-900">{item.question}</span>
                    <span className={`text-xl font-bold text-[#d61b58] transition ${isOpen ? "rotate-180" : "rotate-0"}`}>
                      ▾
                    </span>
                  </button>
                  <div className={`overflow-hidden transition-all duration-300 ${isOpen ? "max-h-40" : "max-h-0"}`}>
                    <p className="px-5 pb-5 text-sm leading-7 text-slate-600">{item.answer}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

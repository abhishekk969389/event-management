"use client";

import Link from "next/link";
import { getContactData } from "../src/lib/getData";
import type { ContactVariant, ContactItem } from "../src/types/event";

const ContactPage = () => {
  const data = getContactData() as ContactVariant;
  const heroBackground = data?.backgroundImage ?? "/event/aboutbgbanner1.jpg";

  return (
    <main className="bg-white font-sans text-slate-900">
      <section
        className="relative overflow-hidden py-22 text-white"
        style={{
          backgroundImage: `url(${heroBackground})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      >
        <div className="relative z-10 mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-3xl md:text-4xl lg:text-5xl">
            {data.title ?? "Start Your Journey"}
          </h1>

          {data.description && (
            <p className="mt-2 text-slate-200 sm:text-xl md:text-2xl font-medium">
              {data.description}
            </p>
          )}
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

      <section className="mx-auto bg-white  max-w-7xl px-4 pt-16 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[0.95fr_1.35fr]">
          <div className="rounded-[2rem] border border-[#f4d4e1] bg-white p-8 shadow-[0_30px_90px_-45px_rgba(214,27,88,0.25)]">
            <div className="space-y-6">
              {(data.contactItems ?? []).map((item: ContactItem, idx: number) => (
                <div
                  key={idx}
                  className={`flex gap-5 ${idx < (data.contactItems?.length ?? 0) - 1 ? "border-b border-[#fae0ec] pb-5" : ""}`}
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#fde8f2] text-[#d61b58]">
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
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#d61b58]">
                      {item.label}
                    </p>
                    <p className="mt-2 whitespace-pre-line text-sm leading-6 text-slate-700">
                      {item.value}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[2rem] border border-[#f4d4e1] bg-white p-8 shadow-[0_30px_90px_-45px_rgba(214,27,88,0.25)]">
            <form className="space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <input
                  type="text"
                  placeholder={data.form?.namePlaceholder ?? "Your Name"}
                  className="h-14 w-full rounded-3xl border border-[#f3d2df] bg-[#fff5f9] px-4 text-sm text-slate-700 outline-none placeholder:text-slate-400 focus:border-[#d61b58] focus:ring-2 focus:ring-[#d61b58]/10 sm:px-5"
                />
                <input
                  type="email"
                  placeholder={data.form?.emailPlaceholder ?? "Email Address"}
                  className="h-14 w-full rounded-3xl border border-[#f3d2df] bg-[#fff5f9] px-4 text-sm text-slate-700 outline-none placeholder:text-slate-400 focus:border-[#d61b58] focus:ring-2 focus:ring-[#d61b58]/10 sm:px-5"
                />
              </div>

              <input
                type="text"
                placeholder={data.form?.subjectPlaceholder ?? "Subject"}
                className="h-14 w-full rounded-3xl border border-[#f3d2df] bg-[#fff5f9] px-4 text-sm text-slate-700 outline-none placeholder:text-slate-400 focus:border-[#d61b58] focus:ring-2 focus:ring-[#d61b58]/10 sm:px-5"
              />

              <textarea
                rows={5}
                placeholder={data.form?.messagePlaceholder ?? "Message"}
                className="w-full rounded-[1.5rem] border border-[#f3d2df] bg-[#fff5f9] px-4 py-4 text-sm text-slate-700 outline-none placeholder:text-slate-400 focus:border-[#d61b58] focus:ring-2 focus:ring-[#d61b58]/10 sm:px-5"
              />

              <button
                type="button"
                className="inline-flex h-14 w-full items-center justify-center gap-3 rounded-3xl bg-[#d61b58] px-8 text-sm font-semibold text-white transition hover:bg-[#b01648]"
              >
                {data.form?.buttonLabel ?? "Send Message"}
                {data.form?.buttonIcon === "send" && (
                  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M22 2 11 13" />
                    <path d="M22 2 15 22 11 13 2 9 22 2Z" />
                  </svg>
                )}
              </button>
            </form>
          </div>
        </div>
      </section>
    </main>
  );
};

export default ContactPage;

import Image from "next/image";
import Link from "next/link";
import { getEventCategoriesData } from "../src/lib/getData";
import type { EventCategoryItem, EventCategoryVariant } from "../src/types/event";

export default function EventPage() {
  const data = getEventCategoriesData() as EventCategoryVariant;
  const items = data.items ?? [];
  const heroBackground = data.heroImage;

  return (
    <main className="min-h-screen bg-white font-sans text-slate-800">
      <section
        className="relative w-full overflow-hidden py-22"
        style={heroBackground ? { backgroundImage: `url(${heroBackground})`, backgroundSize: 'cover', backgroundPosition: 'center center', backgroundRepeat: 'no-repeat' } : undefined}
      >
        <div className="absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-black/50" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/10 to-[#111111]/10 backdrop-blur-sm" />
        </div>
        <div className="relative mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          {data.pretitle && (
            <p className="text-xs font-semibold uppercase tracking-[0.32em] text-pink-300 sm:text-sm">
              {data.pretitle}
            </p>
          )}
          <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-3xl md:text-4xl lg:text-5xl">
            {data.title}
          </h1>
          {data.subtitle && (
            <p className="mt-2 text-slate-200 sm:text-xl md:text-2xl font-medium">
              {data.subtitle}
            </p>
          )}
          {data.description && (
            <p className="mx-auto mt-4 max-w-2xl text-base leading-8 text-slate-200 sm:text-lg">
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


      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="space-y-10">
          {items.map((item: EventCategoryItem, index: number) => (
            <article
              key={`${item.title}-${index}`}
              className="grid items-start bg-[#fffafc] gap-8 rounded-[2rem] border border-[#f2dce3] bg-gradient-to-br from-white via-[#fffafc] to-[#fff3f7] p-5 shadow-sm shadow-[#f4d4e1] lg:grid-cols-[1.05fr_0.95fr] lg:gap-10 lg:p-8"
            >
              <div className={`relative overflow-hidden rounded-[1.5rem] ${index % 2 === 0 ? "lg:order-1" : "lg:order-2"}`}>
                {item.image && (
                  <Image
                    src={item.image}
                    alt={item.imageAlt ?? item.title ?? "Event category"}
                    width={900}
                    height={670}
                    className="h-[300px] w-full object-cover sm:h-[340px]"
                  />
                )}
              </div>

              <div className={`flex h-full flex-col justify-start gap-3 ${index % 2 === 0 ? "lg:order-2" : "lg:order-1"}`}>
                {item.badge && (
                  <p className="inline-flex h-6 justify-center text-center w-50 rounded-full bg-[#fff1f5] px-3 py-1 text-xs font-semibold uppercase tracking-[0.3em] text-[#d61b58]">
                    {item.badge}
                  </p>
                )}
                <h2 className=" text-2xl font-bold text-slate-900 sm:text-3xl">
                  {item.title}
                </h2>
                <p className="max-w-2xl text-base leading-6 text-slate-600 sm:text-md">
                  {item.description}
                </p>
                {/* <Link
                  href={item.href ?? "/contact"}
                  className="inline-flex items-center rounded-full border border-[#d61b58] px-5 py-2.5 text-sm font-semibold text-[#d61b58] transition hover:bg-[#d61b58] hover:text-white"
                >
                  Explore more
                </Link> */}
              </div>
            </article>
          ))}
        </div>
      </section>

      {data.ctaTitle && (
        <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 lg:pb-">
          <div className="rounded-[2rem] border bg-gradient-to-r from-[#d61b58] to-[#f04a84] p-8 text-white lg:p-10">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-2xl">
                <p className="text-sm font-semibold uppercase tracking-[0.3em] text-pink-100">Ready to celebrate?</p>
                <h3 className="mt-2 text-2xl font-bold sm:text-3xl">{data.ctaTitle}</h3>
                {data.ctaDescription && (
                  <p className="mt-3 text-base leading-7 text-pink-50">{data.ctaDescription}</p>
                )}
              </div>
              {data.ctaButton && (
                <Link
                  href={data.ctaButton.href ?? "/contact"}
                  className="inline-flex items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#d61b58] transition hover:bg-[#fff1f5]"
                >
                  {data.ctaButton.label}
                </Link>
              )}
            </div>

            {data.ctaItems && data.ctaItems.length > 0 && (
              <div className="mt-8 grid gap-4 sm:grid-cols-3">
                {data.ctaItems.map((item, index) => (
                  <div key={`${item.label}-${index}`} className="rounded-[1.25rem] border border-white/20 bg-white/10 p-4 backdrop-blur-sm">
                    <p className="text-xl font-bold">{item.value}</p>
                    <p className="mt-1 text-sm text-pink-100">{item.label}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>
      )}

    </main>
  );
}

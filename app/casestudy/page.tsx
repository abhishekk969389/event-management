import Image from "next/image";
import Link from "next/link";
import { getCaseStudyData } from "../src/lib/getData";
import type { CaseStudyHighlight, CaseStudyProjectPoint, CaseStudyStat, CaseStudyVariant } from "../src/types/event";

const CaseStudyPage = () => {
  const data = getCaseStudyData() as CaseStudyVariant | undefined;

  if (!data) {
    return null;
  }

  return (
    <main className=" font-sans text-slate-900">
      <section
        className="relative w-full overflow-hidden py-22"
        style={
          data.heroBackground
            ? {
              backgroundImage: `url(${data.heroBackground})`,
              backgroundSize: "cover",
              backgroundPosition: "center center",
              backgroundRepeat: "no-repeat",
            }
            : undefined
        }
      >

        <div className="relative mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-3xl md:text-4xl lg:text-5xl">
            {data.title}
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

      <section className="mx-auto max-w-7xl px-4 pt-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="rounded-[2rem] border border-[#f4d4e1] bg-white p-6 shadow-[0_24px_80px_-40px_rgba(214,27,88,0.28)] sm:p-8 lg:p-10">
            {data.featuredImage && (
              <div className="relative mb-8 h-72 overflow-hidden rounded-[1.5rem] sm:h-96">
                <Image
                  src={data.featuredImage}
                  alt={data.featuredImageAlt ?? data.title ?? "Case study image"}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 60vw"
                />
              </div>
            )}

            {data.stats && data.stats.length > 0 && (
              <div className="grid gap-4 md:grid-cols-3">
                {data.stats.map((stat: CaseStudyStat, index: number) => (
                  <div key={index} className="rounded-[1.25rem] border border-[#f4d4e1] bg-[#fff5f8] p-4">
                    <p className="text-2xl font-black text-[#d61b58]">{stat.value}</p>
                    <p className="mt-1 text-sm text-slate-600">{stat.label}</p>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="space-y-6">
            {data.highlights && data.highlights.length > 0 && (
              <div className="rounded-[1.5rem] border border-[#f4d4e1] bg-white p-6 shadow-sm">
                <h2 className="text-2xl font-semibold text-slate-900">What made it special</h2>
                <div className="mt-5 space-y-4">
                  {data.highlights.map((item: CaseStudyHighlight, index: number) => (
                    <div key={index} className="rounded-2xl border border-[#f4d4e1] bg-[#fff5f8] p-4">
                      <h3 className="font-semibold text-slate-900">{item.title}</h3>
                      <p className="mt-2 text-sm leading-7 text-slate-600">{item.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}


          </div>
        </div>
        {data.projectTitle && (
          <div className="rounded-[1.5rem] border mt-16 border-[#f4d4e1] bg-[#fff5f8] p-6">
            <h3 className="text-xl font-semibold text-slate-900">{data.projectTitle}</h3>
            <p className="mt-3 text-base leading-6 text-slate-600">{data.projectDescription}</p>

            {data.projectPoints && data.projectPoints.length > 0 && (
              <div className="mt-3 space-y-3">
                {data.projectPoints.map((point: CaseStudyProjectPoint, index: number) => (
                  <div key={index}>
                    <h4 className="font-semibold text-slate-900">{point.title}</h4>
                    <p className="mt-2 text-sm leading-5 text-slate-600">{point.description}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </section>

      {data.ctaLabel && data.ctaHref && (
        <section className="mx-auto max-w-7xl px-4 pt-16 sm:px-6 lg:px-8">
          <div className="rounded-[2rem] border border-[#f4d4e1] bg-gradient-to-r from-[#d61b58] to-[#b01648] p-8 text-center text-white shadow-[0_24px_80px_-40px_rgba(214,27,88,0.45)]">
            <h2 className="text-2xl font-semibold sm:text-3xl">Ready to create something unforgettable?</h2>
            <Link
              href={data.ctaHref}
              className="mt-6 inline-flex items-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#d61b58] transition hover:bg-[#fff5f8]"
            >
              {data.ctaLabel}
            </Link>
          </div>
        </section>
      )}
    </main>
  );
};

export default CaseStudyPage;

import Image from "next/image";
import Link from "next/link";
import type { BlogDetailsVariant, BlogPost } from "../../../types/event";

export default function BlogDetailsSection({
  data,
  relatedPosts,
}: {
  data: BlogDetailsVariant;
  relatedPosts: BlogPost[];
}) {
  return (
    <>
    <section className="mx-auto max-w-7xl px-4 pt-16 sm:px-6 lg:px-8">
  <div className="grid items-start gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">

    {/* Left - Image */}
    <div className="relative lg:sticky lg:top-28">
      {data.featuredImage && (
        <div className="relative h-[24rem] overflow-hidden rounded-[2rem] sm:h-[30rem] lg:h-[38rem]">
          <Image
            src={data.featuredImage}
            alt={data.featuredImageAlt ?? data.title ?? "Blog post"}
            fill
            className="object-cover transition-transform duration-700 hover:scale-105"
            sizes="(max-width: 1024px) 100vw, 45vw"
          />
        </div>
      )}
    </div>

    {/* Right - Content */}
    <div className="pt-2">

      {/* Meta */}
      <div className="flex flex-wrap items-center gap-3 text-sm text-slate-500">
        {data.category && (
          <span className="rounded-full bg-[#fee4ee] px-3 py-1 font-semibold text-[#d61b58]">
            {data.category}
          </span>
        )}

        {data.author && <span>{data.author}</span>}
        {data.date && <span>• {data.date}</span>}
        {data.readTime && <span>• {data.readTime}</span>}
      </div>

      {/* Title */}
      {data.title && (
        <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl lg:text-3xl">
          {data.title}
        </h1>
      )}

      {/* Description */}
      {data.description && (
        <p className="mt-4 border-l-4 border-[#d61b58] pl-4 text-lg italic leading-relaxed text-slate-600">
          {data.description}
        </p>
      )}

      {/* Content */}
      {data.content && data.content.length > 0 && (
        <div className="mt-4 space-y-6 text-slate-700 leading-relaxed">
          {data.content.map((block, bIdx) => {
            if (block.type === "paragraph") {
              return (
                <p
                  key={bIdx}
                  className="text-base leading-6 sm:text-md"
                >
                  {block.text}
                </p>
              );
            }

            if (block.type === "heading") {
              return (
                <h3
                  key={bIdx}
                  className="mt-5 text-xl font-bold text-slate-900 sm:text-2xl"
                >
                  {block.text}
                </h3>
              );
            }

            return null;
          })}
        </div>
      )}
    </div>
     
  </div>
</section>

      {data.bottomSection && (
        <section className="mx-auto max-w-7xl px-4 mt-8 md:mt-10 lg:mt-14 sm:px-6 lg:px-8">
          <div className="grid gap-8 rounded-[2rem] border border-[#f4d4e1] bg-white p-6 shadow-[0_24px_80px_-40px_rgba(214,27,88,0.28)] lg:grid-cols-[1.05fr_0.95fr] lg:p-10">
            <div className="flex flex-col justify-center">
              {data.bottomSection.title && (
                <h3 className="mt-3 text-2xl font-semibold text-slate-900 sm:text-2xl">
                  {data.bottomSection.title}
                </h3>
              )}
              {data.bottomSection.description && (
                <p className=" mt-2 text-base sm:text-md leading-6 text-slate-600">
                  {data.bottomSection.description}
                </p>
              )}
            </div>

            {data.bottomSection.image && (
              <div className="relative h-72 overflow-hidden rounded-[1.5rem] lg:h-80">
                <Image
                  src={data.bottomSection.image}
                  alt={data.bottomSection.imageAlt ?? data.bottomSection.title ?? "Blog detail illustration"}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
            )}
          </div>
        </section>
      )}
    </>
  );
}

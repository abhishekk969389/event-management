import Image from "next/image";
import Link from "next/link";
import { getBlogDetailsData, getBlogData } from "../src/lib/getData";
import type { BlogDetailsContentBlock, BlogDetailsVariant, BlogPost } from "../src/types/event";

const BlogDetailsPage = () => {
  const data = getBlogDetailsData() as BlogDetailsVariant | undefined;
  const blogData = getBlogData();
  const relatedPosts = data?.relatedPosts ?? blogData?.posts ?? [];

  if (!data) {
    return null;
  }

  return (
    <main className="bg-zinc-50 font-sans text-slate-900">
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
        <div className="absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-black/50" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/10 to-[#111111]/10 backdrop-blur-sm" />
        </div>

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
        <div className="grid gap-10 lg:grid-cols-[1.7fr_0.9fr]">
          <div className="rounded-[2rem] border border-[#f4d4e1] bg-white p-6 shadow-[0_24px_80px_-40px_rgba(214,27,88,0.28)] sm:p-8 lg:p-10">
            {data.featuredImage && (
              <div className="relative mb-8 h-72 overflow-hidden rounded-[1.5rem] sm:h-90">
                <Image
                  src={data.featuredImage}
                  alt={data.featuredImageAlt ?? data.title ?? "Blog post"}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1030px) 100vw, 70vw"
                />
              </div>
            )}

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
          </div>

          <aside className="space-y-6">
            <div className="rounded-[1.5rem] border border-[#f4d4e1] bg-[#fff5f8] p-4">
              <h3 className="text-xl font-semibold text-slate-900">Planning tips</h3>
              <p className="mt-2 text-sm leading-7 text-slate-600">
                Keep your timeline clear, your guest flow smooth, and your vendors aligned for a celebration that feels effortless.
              </p>
            </div>

            {data.relatedTitle && (
              <div className="rounded-[1.5rem] border border-[#f4d4e1] bg-white p-4 shadow-sm">
                <h3 className="text-xl font-semibold text-slate-900">{data.relatedTitle}</h3>
                <div className="mt-3 space-y-4">
                  {relatedPosts.map((post: BlogPost, index: number) => (
                    <Link key={index} href={post.link ? post.link : `/blogdetails?slug=${encodeURIComponent(post.title ?? "blog")}`} className="block rounded-2xl border border-[#f4d4e1] p-4 transition hover:-translate-y-1 hover:shadow-md">
                      <p className="text-sm font-semibold text-[#d61b58]">{post.label}</p>
                      <h4 className="mt-1 font-semibold text-slate-900">{post.title}</h4>
                      <p className="mt- text-sm leading-6 text-slate-600">{post.description}</p>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </aside>
        </div>
      </section>

      {data.bottomSection && (
        <section className="mx-auto max-w-7xl px-4 pt-16 sm:px-6 lg:px-8">
          <div className="grid gap-8 rounded-[2rem] border border-[#f4d4e1] bg-white p-6 shadow-[0_24px_80px_-40px_rgba(214,27,88,0.28)] lg:grid-cols-[1.05fr_0.95fr] lg:p-10">
            <div className="flex flex-col justify-center">
              {data.bottomSection.title && (
                <h3 className="mt-3 text-2xl font-semibold text-slate-900 sm:text-2xl">
                  {data.bottomSection.title}
                </h3>
              )}
              {data.bottomSection.description && (
                <p className=" mt-2 text-base sm:text-lg leading-8 text-slate-600">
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
    </main>
  );
};

export default BlogDetailsPage;

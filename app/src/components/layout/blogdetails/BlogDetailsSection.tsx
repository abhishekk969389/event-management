import Image from "next/image";
import Link from "next/link";
import type { BlogDetailsVariant, BlogPost } from "../../../types/event";

const getPostIdentifier = (postLink?: string) => {
  if (!postLink) return undefined;
  const [path, query = ""] = postLink.split("?");
  const params = new URLSearchParams(query);
  return params.get("id") ?? path;
};

export default function BlogDetailsSection({
  data,
  relatedPosts,
  currentId,
}: {
  data: BlogDetailsVariant;
  relatedPosts: BlogPost[];
  currentId?: string;
}) {
  const featuredImage = data.featuredImage ?? data.heroBackground ?? "/event/blog1.jpg";
  const recentPosts = (relatedPosts ?? []).filter((post) => {
    if (!currentId) return true;
    return getPostIdentifier(post.link) !== currentId;
  });

  return (
    <>
    <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-8 md:mt-10 lg:mt-14">
  {/* Grid ratio change kiya hai: Left side 1.4fr (Wider), Right side 0.6fr (Narrow) */}
  <div className="grid items-start gap-8 lg:grid-cols-[1.4fr_0.6fr] lg:gap-10">
    
    {/* LEFT SIDE - Wider Section (Image + Main Content) */}
    <div className="space-y-6">
      {/* Featured Image Block */}
      <div className="relative h-[24rem] overflow-hidden rounded-[2rem] border border-[#f4d4e1] shadow-[0_24px_80px_-40px_rgba(214,27,88,0.28)] sm:h-[28rem] lg:h-[28rem]">
        <Image
          src={featuredImage}
          alt={data.featuredImageAlt ?? data.title ?? "Blog post"}
          fill
          className="object-cover transition-transform duration-700 hover:scale-105"
          sizes="(max-width: 1024px) 100vw, 70vw"
        />
      </div>

      {/* Article Content Block */}
      <div className=" p-6 sm:p-8">
        <div className="flex flex-wrap items-center gap-3 text-sm text-slate-500">
          {data.category && (
            <span className="rounded-full px-3 py-1 font-semibold text-[#d61b58]">
              {data.category}
            </span>
          )}
          {data.author && <span>{data.author}</span>}
          {data.date && <span>• {data.date}</span>}
          {data.readTime && <span>• {data.readTime}</span>}
        </div>

        {data.title && (
          <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
            {data.title}
          </h1>
        )}

        {data.description && (
          <p className="mt-4 border-l-4 border-[#d61b58] pl-4 text-lg italic leading-relaxed text-slate-600">
            {data.description}
          </p>
        )}

        {data.content && data.content.length > 0 && (
          <div className="mt-6 space-y-6 text-slate-700 leading-relaxed">
            {data.content.map((block, bIdx) => {
              if (block.type === "paragraph") {
                return (
                  <p key={bIdx} className="text-base leading-6 sm:text-[17px] md:text-md">
                    {block.text}
                  </p>
                );
              }

              if (block.type === "heading") {
                return (
                  <h3 key={bIdx} className="mt-4 text-xl font-bold text-slate-900 sm:text-2xl">
                    {block.text}
                  </h3>
                );
              }

              if (block.type === "quote") {
                return (
                  <blockquote key={bIdx} className="rounded-2xl border border-[#f4d4e1] bg-[#fff7fa] p-4 text-lg font-semibold text-slate-700">
                    “{block.text}”
                  </blockquote>
                );
              }

              if (block.type === "list" && block.items?.length) {
                return (
                  <ul key={bIdx} className="ml-5 list-disc space-y-2 text-base text-slate-700">
                    {block.items.map((item, index) => (
                      <li key={`${bIdx}-${index}`}>{item}</li>
                    ))}
                  </ul>
                );
              }

              return null;
            })}
          </div>
        )}
      </div>
    </div>

    {/* RIGHT SIDE - Narrow Sidebar (Recent Posts) */}
   <aside className="lg:sticky lg:top-28">
  <div className="rounded-[2rem] border border-[#f4d4e1] bg-white p-5 shadow-[0_24px_80px_-40px_rgba(214,27,88,0.28)] sm:p-6">
    <h3 className="text-xl font-extrabold tracking-tight text-slate-900">
      Recent Posts
    </h3>
    <p className="mt-1 text-xs text-slate-500">Browse the latest blog posts.</p>

    <div className="mt-5 space-y-4">
      {recentPosts.length > 0 ? (
        recentPosts.map((post, index) => (
          <Link
            key={`${post.title}-${index}`}
            href={post.link ?? "#"}
            /* Item padding p-1.5 se p-3 ki hai height badhane ke liye */
            className="flex items-center gap-3.5 rounded-2xl border border-transparent p-3 transition hover:border-[#f4d4e1] hover:bg-[#fff7fa]"
          >
            {/* Image size h-14 w-14 se h-20 w-20 kar diya hai */}
            <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl">
              <Image
                src={post.image ?? "/event/blog1.jpg"}
                alt={post.alt ?? post.title ?? "Blog post"}
                fill
                className="object-cover"
                sizes="80px"
              />
            </div>

            <div className="min-w-0 flex-1">
              <p className="text-[10px] font-extrabold uppercase tracking-[0.15em] text-[#d61b58]">
                {post.label ?? "Blog"}
              </p>
              {/* Title font size text-xs se text-sm aur line-clamp-2 kiya hai */}
              <h4 className="mt-1 text-sm font-bold leading-tight text-slate-800 line-clamp-2">
                {post.title}
              </h4>
              {/* Description text size text-[11px] se text-xs aur line-clamp-2 kiya hai */}
              <p className="mt-1 text-xs leading-5 text-slate-500 line-clamp-2">
                {post.description}
              </p>
            </div>
          </Link>
        ))
      ) : (
        <p className="rounded-2xl bg-[#fff7fa] p-4 text-xs text-slate-600">
          No additional posts available right now.
        </p>
      )}
    </div>
  </div>
</aside>

  </div>
</section>

     
    </>
  );
}

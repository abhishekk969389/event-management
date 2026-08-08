"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { getBlogData } from "../../lib/getData";
import type { BlogVariant, BlogPost } from "../../types/event";

const BlogSection = () => {
  const data = getBlogData() as BlogVariant;
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const showSection = () => setIsVisible(true);

    showSection();
    const fallbackTimer = window.setTimeout(showSection, 250);

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          showSection();
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(section);
    return () => {
      observer.disconnect();
      window.clearTimeout(fallbackTimer);
    };
  }, []);

  return (
    <section ref={sectionRef} className="w-full bg-[#fff0f5] mt-8 md:mt-10 lg:mt-14">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
        <div className="mb-6 text-center sm:mb-8">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[#d61b58]">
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

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {(data.posts ?? []).map((post: BlogPost, idx: number) => (
            <article
              key={idx}
              className={`w-full overflow-hidden rounded-[1.5rem] border border-[#f4d4e1] bg-white shadow-[0_20px_60px_-40px_rgba(214,27,88,0.25)] transition duration-700 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'} hover:-translate-y-1 hover:shadow-[0_25px_70px_-40px_rgba(214,27,88,0.35)]`}
              style={{ transitionDelay: `${idx * 100}ms` }}
            >
              <div className="relative h-48 overflow-hidden bg-slate-100 sm:h-64 group">
                <Image
                  src={post.image ?? ''}
                  alt={post.alt ?? ''}
                  fill
                  className="object-cover transition duration-500 group-hover:scale-105"
                  sizes="(max-width: 1024px) 100vw, 33vw"
                />
              </div>

              <div className="space-y-2 p-4 sm:p-6">
                <div className="flex flex-col gap-3 text-xs font-semibold text-slate-500 sm:flex-row sm:items-center sm:justify-between">
                  <span className="rounded-full h-6 w-20  bg-[#fee4ee] px-3 py-1 text-[#d61b58]">
                    {post.label}
                  </span>
                  <span className="inline-flex items-center gap-2 text-slate-500">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
                      <path d="M19 3h-1V1h-2v2H8V1H6v2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2Zm0 16H5V8h14v11Zm0-13H5V5h14v1Z" />
                    </svg>
                    {post.date}
                  </span>
                </div>

                <h3 className="text-lg font-semibold text-slate-900">{post.title}</h3>
                <p className="text-sm leading-5 text-slate-600">{post.description}</p>

                <Link
                  href={post.link ?? '#'}
                  className="group inline-flex items-center gap-1 text-sm font-semibold text-[#d61b58] transition hover:text-[#b01648]"
                >
                  {data.buttonLabel ?? 'Read More'}
                  <span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-1.5">
                    {data.buttonIcon ?? '→'}
                  </span>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BlogSection;

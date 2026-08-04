"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { getBlogData } from "../src/lib/getData";
import type { BlogVariant, BlogPost } from "../src/types/event";

const BlogPage = () => {
  const data = getBlogData() as BlogVariant;
  const posts = data.posts ?? [];
  const heroBackground = (data as any).backgroundImage ?? (data as any).heroBackground ?? null;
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

  return (
    <main className="bg-zinc-50 font-sans text-slate-900">
      <section
        className="relative w-full overflow-hidden py-22"
        style={heroBackground ? { backgroundImage: `url(${heroBackground})`, backgroundSize: 'cover', backgroundPosition: 'center center', backgroundRepeat: 'no-repeat' } : undefined}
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


      <section ref={sectionRef} className="mx-auto max-w-7xl px-4 pt-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {(data.posts ?? []).map((post: BlogPost, idx: number) => (
            <article
              key={idx}
              className={`w-full overflow-hidden rounded-[1.5rem] border border-[#f4d4e1] transition duration-700 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'} hover:shadow-[0_25px_70px_-40px_rgba(214,27,88,0.35)]`}
              style={{ transitionDelay: `${idx * 100}ms` }}
            >
              <div className="relative h-48 overflow-hiddensm:h-64 group">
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
      </section>
    </main>
  );
};

export default BlogPage;

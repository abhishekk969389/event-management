"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { BlogVariant, BlogPost } from "../../../types/event";
import Pagination from "../../../ui/pagination";

const POSTS_PER_PAGE = 3;

export default function BlogSection({ data }: { data: BlogVariant }) {
  const [isVisible, setIsVisible] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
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

  const posts = data.posts ?? [];
  const totalPages = Math.ceil(posts.length / POSTS_PER_PAGE);

  // Reset to page 1 if current page becomes out of bounds
  useEffect(() => {
    if (currentPage > totalPages && totalPages > 0) {
      setCurrentPage(1);
    }
  }, [posts.length, totalPages, currentPage]);

  const indexOfLastPost = currentPage * POSTS_PER_PAGE;
  const indexOfFirstPost = indexOfLastPost - POSTS_PER_PAGE;
  const currentPosts = posts.slice(indexOfFirstPost, indexOfLastPost);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    if (sectionRef.current) {
      const yOffset = -100; // Offset to keep fixed header from overlapping
      const element = sectionRef.current;
      const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  return (
    <section ref={sectionRef} className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-8 md:mt-10 lg:mt-14 pb-16">
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {currentPosts.map((post: BlogPost, idx: number) => (
          <article
            key={idx}
            className={`w-full overflow-hidden rounded-[1.5rem] border border-[#f4d4e1] transition duration-700 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'} hover:shadow-[0_25px_70px_-40px_rgba(214,27,88,0.35)]`}
            style={{ transitionDelay: `${idx * 100}ms` }}
          >
            <div className="relative h-48 overflow-hidden sm:h-64 group">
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
                <span className="rounded-full h-6 px-3 py-1 bg-[#fee4ee] text-[#d61b58] text-center flex items-center justify-center">
                  {post.label}
                </span>
                <span className="inline-flex items-center gap-2 text-slate-500">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
                    <path d="M19 3h-1V1h-2v2H8V1H6v2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2Zm0 16H5V8h14v11Zm0-13H5V5h14v1Z" />
                  </svg>
                  {post.date}
                </span>
              </div>

              <h3 className="text-lg font-semibold text-slate-900 line-clamp-1">{post.title}</h3>
              <p className="text-sm leading-5 text-slate-600 line-clamp-2">{post.description}</p>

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

      {/* Pagination Controls */}
      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={handlePageChange}
      />
    </section>
  );
}

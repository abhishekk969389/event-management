"use client";

import { getBlogData } from "../../lib/getData";
import type { BlogVariant } from "../../types/event";
import Banner from "../../ui/banner";
import BlogSection from "../../components/layout/blog/BlogSection";

export default function BlogPage() {
  const data = getBlogData() as BlogVariant;

  return (
    <main className="bg-zinc-50 font-sans text-slate-900">
      <Banner data={data} />
      <BlogSection data={data} />
    </main>
  );
}

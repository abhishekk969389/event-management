import { getBlogDetailsData, getBlogData } from "../../lib/getData";
import type { BlogDetailsVariant } from "../../types/event";
import Banner from "../../ui/banner";
import BlogDetailsSection from "../../components/layout/blogdetails/BlogDetailsSection";

interface PageProps {
  searchParams: Promise<{ id?: string }> | { id?: string };
}

const BlogDetailsPage = async ({ searchParams }: PageProps) => {
  const resolvedParams = searchParams ? await searchParams : {};
  const id = resolvedParams?.id;

  const data = getBlogDetailsData(id) as BlogDetailsVariant | undefined;
  const blogData = getBlogData();

  if (!data) {
    return null;
  }

  const relatedPosts = blogData?.posts ?? data.relatedPosts ?? [];

  return (
    <main className="font-sans text-slate-900">
      <Banner data={data} />
      <BlogDetailsSection data={data} relatedPosts={relatedPosts} currentId={id} />
    </main>
  );
};

export default BlogDetailsPage;


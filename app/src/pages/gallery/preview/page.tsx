"use client";

import { useSearchParams } from "next/navigation";
import { useEffect, useState, Suspense } from "react";
import { getGalleryData } from "../../../lib/getData";
import type { GalleryVariant } from "../../../types/event";
import GalleryPreview from "../../../components/layout/gallery/Gallerypreview";

function PreviewContent() {
  const searchParams = useSearchParams();

  const type = searchParams?.get("type") || "mainpage";
  const category = searchParams?.get("category") || "";
  const initialIndex = parseInt(searchParams?.get("index") || "0", 10);

  const [data, setData] = useState<GalleryVariant | null>(null);

  useEffect(() => {
    const galleryData = getGalleryData();
    if (galleryData) {
      setData(galleryData);
    }
  }, []);

  if (!data) {
    return (
      <div className="fixed inset-0 w-screen h-screen flex items-center justify-center bg-slate-950 text-white font-sans z-[9999]">
        <div className="text-center">
          <p className="text-lg animate-pulse">{data ? (data as GalleryVariant).loadingLabel || "Loading gallery data..." : "Loading gallery data..."}</p>
        </div>
      </div>
    );
  }

  return (
    <GalleryPreview
      data={data}
      type={type}
      category={category}
      initialIndex={initialIndex}
    />
  );
}

export default function GalleryPreviewPage() {
  return (
    <Suspense
      fallback={
        <div className="fixed inset-0 w-screen h-screen flex items-center justify-center bg-slate-950 text-white font-sans z-[9999]">
          <div className="text-center">
            <p className="text-lg animate-pulse">Loading preview...</p>
          </div>
        </div>
      }
    >
      <PreviewContent />
    </Suspense>
  );
}

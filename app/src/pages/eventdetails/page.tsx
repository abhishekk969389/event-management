import { getPopularEventData, getPopularEventsData } from "../../lib/getData";
import Banner from "../../ui/banner";
import type { BannerSection } from "../../types/event";
import Link from "next/link";
import { IconArrowLeft } from "@tabler/icons-react";
import EventDetails from "../../components/layout/eventdetails/eventdetails";

interface PageProps {
  searchParams: Promise<{ id?: string }> | { id?: string };
}

const EventDetailsPage = async ({ searchParams }: PageProps) => {
  const resolvedParams = searchParams ? await searchParams : {};
  const id = resolvedParams?.id;

  if (!id) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-white font-sans text-slate-900">
        <div className="text-center p-6 max-w-md">
          <h2 className="text-2xl font-extrabold text-[#d61b58] mb-2">Event ID is missing</h2>
          <p className="text-slate-500 text-sm mb-6">Please specify a valid event ID in the URL to view details.</p>
          <Link href="/" className="inline-flex items-center gap-2 bg-[#d61b58] hover:bg-[#b01648] text-white px-5 py-2.5 rounded-full text-sm font-semibold transition-colors shadow-lg shadow-[#d61b58]/20">
            <IconArrowLeft className="h-4 w-4" /> Back to Home
          </Link>
        </div>
      </main>
    );
  }

  const event = getPopularEventData(id);

  if (!event) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-white font-sans text-slate-900">
        <div className="text-center p-6 max-w-md">
          <h2 className="text-2xl font-extrabold text-[#d61b58] mb-2">Event Not Found</h2>
          <p className="text-slate-500 text-sm mb-6">We couldn't find an event matching the ID: <span className="font-mono bg-slate-50 px-2 py-1 rounded text-slate-700">{id}</span></p>
          <Link href="/" className="inline-flex items-center gap-2 bg-[#d61b58] hover:bg-[#b01648] text-white px-5 py-2.5 rounded-full text-sm font-semibold transition-colors shadow-lg shadow-[#d61b58]/20">
            <IconArrowLeft className="h-4 w-4" /> Back to Home
          </Link>
        </div>
      </main>
    );
  }

  const popularEventsData = getPopularEventsData();

  const bannerData: BannerSection = {
    title: event.title,
    subtitle: event.category || "Featured Event",
    backgroundImage: "/event/sectionmainbg.jpg",
    breadcrumb: [
      { label: "Home", href: "/" },
      { label: "Events", href: "/" },
      { label: event.title || "Details" }
    ]
  };

  return (
    <main className="font-sans text-slate-900 min-h-screen">
    
      <Banner data={bannerData} />
  
      <EventDetails event={event} config={popularEventsData} />
    </main>
  );
};

export default EventDetailsPage;

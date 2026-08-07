import { getEventCategoriesData } from "../../lib/getData";
import type { EventCategoryVariant } from "../../types/event";
import Banner from "../../ui/banner";
import EventCategoryList from "../../components/layout/event/EventCategoryList";
import EventCTASection from "../../components/layout/event/EventCTASection";

export default function EventPage() {
  const data = getEventCategoriesData() as EventCategoryVariant;
  const items = data.items ?? [];

  return (
    <main className="min-h-screen bg-white font-sans text-slate-800">
      <Banner data={data} />
      <EventCategoryList items={items} />
      <EventCTASection data={data} />
    </main>
  );
}

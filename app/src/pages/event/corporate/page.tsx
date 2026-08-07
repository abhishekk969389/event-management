import { getEventCategoryDetailsData } from "../../../lib/getData";
import type { EventDetailVariant } from "../../../types/event";
import Banner from "../../../ui/banner";
import CategoryDetailSection from "../../../components/layout/event/CategoryDetailSection";

export default function CorporateEventPage() {
  const data = getEventCategoryDetailsData("corporate") as EventDetailVariant;

  if (!data) {
    return null;
  }

  return (
    <main className="bg-zinc-50 font-sans text-slate-900">
      <Banner data={data} />
      <CategoryDetailSection data={data} />
    </main>
  );
}

import { getCaseStudyData } from "../../lib/getData";
import type { CaseStudyVariant } from "../../types/event";
import Banner from "../../ui/banner";
import CaseStudySection from "../../components/layout/casestudy/CaseStudySection";

export default function CaseStudyPage() {
  const data = getCaseStudyData() as CaseStudyVariant | undefined;

  if (!data) {
    return null;
  }

  return (
    <main className="font-sans text-slate-900">
      <Banner data={data} />
      <CaseStudySection data={data} />
    </main>
  );
}

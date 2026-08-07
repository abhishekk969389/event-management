"use client";


import { getAboutUsPageData } from "../../lib/getData";
import Banner from "../../ui/banner";
import type { AboutUsPageVariant } from "../../types/event";
import AboutContent from "../../components/layout/about/aboutcontent";
import CtaSection from "../../components/layout/about/aboutcontact";


export default function AboutUsPage() {
  const data: AboutUsPageVariant = getAboutUsPageData();
  return (
    <main className="min-h-screen bg-white font-sans">
      <Banner data={data} />

      <AboutContent data={data}/>
      <CtaSection data={data} />
    </main>
  );
}

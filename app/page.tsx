import Banner from "./src/components/banner";
import PopularEvents from "./src/components/popularEvents";
import AboutSection from "./src/components/about";
import WhyChooseUs from "./src/components/whychoseus";
import AwardsSection from "./src/components/award";
import GallerySection from "./src/components/gallery";
import SpeakersSection from "./src/components/teams";
import FAQSection from "./src/components/faq";
import TestimonialsSection from "./src/components/testimonials";
import BlogSection from "./src/components/blog";
import ContactSection from "./src/components/contact";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black w-full">
      <Banner />
      <AboutSection />
      <WhyChooseUs />
      <PopularEvents />
      <GallerySection />
      <AwardsSection />
      <SpeakersSection />
      <TestimonialsSection />
      <BlogSection />
      <FAQSection />
      <ContactSection />
    </div>
  );
}










































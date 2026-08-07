import Banner from "./src/components/homelayout/banner";
import PopularEvents from "./src/components/homelayout/popularEvents";
import AboutSection from "./src/components/homelayout/about";
import WhyChooseUs from "./src/components/homelayout/whychoseus";
import AwardsSection from "./src/components/homelayout/award";
import GallerySection from "./src/components/homelayout/gallery";
import SpeakersSection from "./src/components/homelayout/teams";
import FAQSection from "./src/components/homelayout/faq";
import TestimonialsSection from "./src/components/homelayout/testimonials";
import BlogSection from "./src/components/homelayout/blog";
import ContactSection from "./src/components/homelayout/contact";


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










































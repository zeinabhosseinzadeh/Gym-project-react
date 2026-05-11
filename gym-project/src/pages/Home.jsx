import Hero from "../components/Hero";
import AboutSection from "../components/AboutSection";
import ClassesSection from "../components/ClassesSection";
import TeamSection from "../components/TeamSection";
import BlogSection from "../components/BlogSection";
import TestimonialsSection from "../components/TestimonialsSection";
import ContactSection from "../components/ContactSection";
import Navbar from "../components/Navbar";
import ShopSection from "../components/ShopSection";

export default function Home() {
  return (
    <>
      <Hero />
      <AboutSection />
      <ClassesSection />
      <TeamSection />
      <ShopSection/>
      <BlogSection />
      <TestimonialsSection />
      <ContactSection />
    </>
  );
}
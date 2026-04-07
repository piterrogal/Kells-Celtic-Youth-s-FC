import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { HighlightStrip } from "@/components/HighlightStrip";
import { ClubIntro } from "@/components/ClubIntro";
import { ActionCards } from "@/components/ActionCards";
import { WhyChoose } from "@/components/WhyChoose";
import { Faq } from "@/components/Faq";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <HighlightStrip />
        <ClubIntro />
        <ActionCards />
        <WhyChoose />
        <Faq />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}

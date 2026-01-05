import { Navbar } from "@/components/ui/Navbar";
import { Footer } from "@/components/ui/Footer";
import { Hero } from "@/components/landing/Hero";
import { BentoGrid } from "@/components/landing/BentoGrid";
import { LogoMarquee } from "@/components/landing/LogoMarquee";
import { ServicesSection } from "@/components/landing/ServicesSection";

export default function Home() {
  return (
    <main className="bg-bg-page min-h-screen text-text-primary font-sans">
      <Navbar />
      <Hero />
      <LogoMarquee />
      <BentoGrid />
      <ServicesSection />
      <div className="bg-bg-surface border-t border-border-light py-32 text-center transition-colors duration-300">
        <h2 className="text-text-primary text-4xl mb-8 font-bold tracking-tight">Ready to modernize?</h2>
        <div className="flex justify-center gap-4">
          <button className="px-8 py-4 bg-text-primary text-bg-page text-sm font-medium hover:opacity-90 transition-opacity">
            Contact Sales
          </button>
          <button className="px-8 py-4 border border-border-light text-text-primary text-sm font-medium hover:bg-bg-page transition-colors">
            View Documentation
          </button>
        </div>
      </div>
      <Footer />
    </main>
  );
}

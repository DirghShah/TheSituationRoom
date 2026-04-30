import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import HowItWorks from "@/components/HowItWorks";
import BetCategories from "@/components/BetCategories";
import TheVibe from "@/components/TheVibe";
import Events from "@/components/Events";
import MarketStats from "@/components/MarketStats";
import WhyLegal from "@/components/WhyLegal";
import BornInBombay from "@/components/BornInBombay";
import Waitlist from "@/components/Waitlist";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#080C18]">
      <Navbar />
      <Hero />
      <HowItWorks />
      <BetCategories />
      <TheVibe />
      <Events />
      <MarketStats />
      <WhyLegal />
      <BornInBombay />
      <Waitlist />
      <Footer />
    </main>
  );
}

import Image from "next/image";
import HeroSection from "./components/HeroSection";
import FeaturedCourses from "./components/FeaturedCourses";
import { StickyScrollRevealDemo } from "./components/scrollEffect";
import { InfiniteMovingCardsDemo } from "./components/infiniteMoving";
import UpcomingWebinars from "./components/upcomingWebinars";
import { AnimatedTooltipPreview } from "./components/instructors";
import Footer from "./components/ui/Footer";


export default function Home() {
  return (
               <main className="min-h-screen bg-black/[0.96] antialiased bg-grid-white/[0,02]">
                
                <HeroSection/>
                <FeaturedCourses/>
                <StickyScrollRevealDemo/>
                <InfiniteMovingCardsDemo/>
                <UpcomingWebinars/>
                <AnimatedTooltipPreview/>
                <Footer/>
               </main>
  );
}

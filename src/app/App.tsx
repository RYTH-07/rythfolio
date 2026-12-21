import { SmoothCursor } from "@/app/components/ui/smooth-cursor";
import PageLoader from "./components/PageLoader";
import DockNav from "./components/DockNav";
import Navigation from "./components/Navigation";
import Hero from "./components/Hero";
import CodeMatrix from "./components/CodeMatrix";
import GitHubHeatmap from "./components/GitHubHeatmap";
import Achievements from "./components/Achievements";
import Certifications from "./components/Certifications";
import Projects from "./components/Projects";
import SkillsGlobe from "./components/SkillsGlobe";
import CurrentlyLearning from "./components/CurrentlyLearning";
import LearningJourney from "./components/LearningJourney";
import Contact from "./components/Contact";
import Guestbook from "./components/Guestbook";
import Footer from "./components/Footer";

import ScrollToTop from "./components/ScrollToTop";
import ProgressBar from "./components/ProgressBar";
import MobileBottomNav from "./components/MobileBottomNav";

export default function App() {
  const fancyCursor = window.matchMedia("(pointer: fine) and (prefers-reduced-motion: no-preference)").matches;
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <PageLoader />
      {fancyCursor && <SmoothCursor />}
      <ProgressBar />
      <Navigation />
      <DockNav />
      <main className="pb-16 lg:pb-0">
        <Hero />
        <SkillsGlobe />
        <CodeMatrix />
        <GitHubHeatmap />
        <Projects />
        <Achievements />
        <Certifications />
        <LearningJourney />
        <CurrentlyLearning />
        <Contact />
        <Guestbook />
      </main>
      <Footer />
      <ScrollToTop />
      <MobileBottomNav />
    </div>
  );
}

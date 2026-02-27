import { useState, useEffect } from "react";
import ParticleCanvas from "@/components/ParticleCanvas";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import CourseGrid from "@/components/CourseGrid";
import Timeline from "@/components/Timeline";
import StatsSection from "@/components/StatsSection";
import Footer from "@/components/Footer";

const Index = () => {
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
  }, [darkMode]);

  return (
    <div className="relative min-h-screen">
      <ParticleCanvas />
      <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />
      <main className="relative z-10">
        <HeroSection />
        <CourseGrid />
        <Timeline />
        <StatsSection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;

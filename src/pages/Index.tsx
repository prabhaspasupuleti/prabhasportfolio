import { useState, useEffect } from 'react';
import { useScroll } from 'framer-motion';
import Scene3D from '@/components/Scene3D';
import Navbar from '@/components/Navbar';
import HeroSection from '@/components/sections/HeroSection';
import AboutSection from '@/components/sections/AboutSection';
import WorksSection from '@/components/sections/WorksSection';
import ToolsSection from '@/components/sections/ToolsSection';
import ContactSection from '@/components/sections/ContactSection';
import ScrollBar from '@/components/ScrollBar';

const Index = () => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="bg-background text-foreground min-h-screen w-full font-body scroll-smooth selection:bg-primary selection:text-primary-foreground">
      <div className="noise" />
      <div className="cursor-glow" style={{ left: mousePos.x, top: mousePos.y }} />
      <Scene3D />
      <Navbar onNavigate={scrollTo} />

      <main className="relative z-10">
        <HeroSection onExplore={() => scrollTo('works')} />
        <AboutSection scrollYProgress={scrollYProgress} />
        <WorksSection />
        <ToolsSection />
        <ContactSection />
      </main>

      <ScrollBar />
    </div>
  );
};

export default Index;

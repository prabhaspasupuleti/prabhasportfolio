import { motion } from 'framer-motion';
import { Play } from 'lucide-react';
import Reveal from '../Reveal';

interface HeroSectionProps {
  onExplore: () => void;
}

const HeroSection = ({ onExplore }: HeroSectionProps) => (
  <motion.section
    id="home"
    initial={{ opacity: 0, y: 40 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-100px" }}
    transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
    className="min-h-screen w-full max-w-7xl mx-auto flex flex-col justify-center px-4 sm:px-6 py-20 sm:py-32 text-center"
  >
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1.2, ease: "easeOut" }}
      className="flex justify-center mb-10"
    >
      <div className="role-badge">Creative video editor</div>
    </motion.div>

    <div className="text-mask">
      <motion.h1
        initial={{ y: 70, opacity: 0, scale: 0.98 }}
        animate={{ y: 0, opacity: 1, scale: 1 }}
        transition={{ duration: 1.5, ease: [0.23, 1, 0.32, 1] }}
        className="font-cinematic text-3xl sm:text-5xl md:text-7xl lg:text-9xl tracking-tight bg-gradient-to-b from-foreground to-foreground/40 bg-clip-text text-transparent"
      >
        PRABHAS PASUPULETI
      </motion.h1>
    </div>

    <Reveal delay={0.5}>
      <div className="flex flex-col sm:flex-row items-center gap-6 sm:gap-10 justify-center mt-10 sm:mt-16">
        <button
          onClick={onExplore}
          className="group relative bg-foreground text-background px-12 py-4 rounded-full text-[10px] font-bold hover:scale-105 transition-all shadow-xl overflow-hidden"
        >
          <span className="relative z-10 flex items-center gap-3 uppercase tracking-widest">
            Explore Projects <Play size={10} fill="currentColor" />
          </span>
          <div className="absolute inset-0 bg-primary translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
        </button>
        <div className="flex items-center gap-4">
          <div className="w-1.5 h-1.5 rounded-full bg-destructive animate-pulse shadow-[0_0_10px_hsl(var(--destructive)/0.5)]" />
          <span className="text-[9px] uppercase tracking-[0.3em] text-foreground/30 font-bold">System Ready // 23.976</span>
        </div>
      </div>
    </Reveal>
  </motion.section>
);

export default HeroSection;

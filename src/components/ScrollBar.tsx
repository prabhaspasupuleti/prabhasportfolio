import { motion, useScroll, useSpring } from 'framer-motion';

const ScrollBar = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });

  return (
    <div className="fixed bottom-0 left-0 w-full h-14 sm:h-20 bg-gradient-to-t from-background via-background/95 to-transparent z-[100] px-4 sm:px-14 flex items-center">
      <div className="w-full flex items-center gap-4 sm:gap-10">
        <div className="text-[7px] font-mono text-foreground/30 uppercase tracking-[0.2em] sm:tracking-[0.4em] hidden sm:block">00:00:00:00</div>
        <div className="flex-1 h-[1px] bg-foreground/10 relative overflow-hidden">
          <motion.div
            style={{ scaleX }}
            className="absolute top-0 left-0 h-full w-full bg-primary origin-left opacity-60 shadow-[0_0_15px_hsl(var(--primary)/0.8)]"
          />
        </div>
        <div className="text-[7px] font-mono text-foreground/30 uppercase tracking-[0.2em] sm:tracking-[0.4em] font-bold hidden sm:block">
          PRABHAS_WORKSPACE.SYNC
        </div>
      </div>
    </div>
  );
};

export default ScrollBar;

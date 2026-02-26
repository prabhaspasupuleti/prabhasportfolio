import { motion, useTransform, MotionValue } from 'framer-motion';
import { User } from 'lucide-react';
import Reveal from '../Reveal';

interface AboutSectionProps {
  scrollYProgress: MotionValue<number>;
}

const AboutSection = ({ scrollYProgress }: AboutSectionProps) => {
  const aboutY = useTransform(scrollYProgress, [0.1, 0.4], [0, -100]);

  return (
    <section id="about" className="max-w-6xl mx-auto px-4 sm:px-6 py-20 sm:py-48">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-32 items-center">
        <motion.div style={{ y: aboutY }}>
          <Reveal>
            <div className="relative aspect-[4/5] rounded-2xl sm:rounded-[3rem] overflow-hidden group">
              <img
                src="https://www.dropbox.com/scl/fi/zyz5bwi1xgosclssozrj6/Untitled-1.png?rlkey=8fj86syqkezrb8319tun0dhja&st=mwaq9r7v&dl=1"
                alt="Prabhas Pasupuleti"
                className="w-full h-full object-contain grayscale opacity-80 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-1000 drop-shadow-[0_0_40px_hsl(var(--primary)/0.1)]"
                onError={(e) => {
                  (e.target as HTMLImageElement).style.display = 'none';
                  const next = (e.target as HTMLImageElement).nextElementSibling as HTMLElement;
                  if (next) next.style.display = 'flex';
                }}
              />
              <div className="hidden absolute inset-0 bg-foreground/[0.03] flex-col items-center justify-center rounded-[3rem]">
                <User size={64} strokeWidth={0.5} className="text-foreground/20 mb-6" />
                <span className="text-[10px] uppercase tracking-[0.8em] font-light text-foreground/10">Image_Buffer</span>
              </div>
            </div>
          </Reveal>
        </motion.div>

        <div className="space-y-12">
          <Reveal>
            <h2 className="font-header text-4xl font-bold tracking-tight italic">About me.</h2>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="space-y-6 text-foreground/50 text-base md:text-lg font-light leading-relaxed tracking-tight">
              <p>
                With a passion for visual storytelling, I transform raw footage into compelling narratives that resonate with audiences. Every cut, transition, and effect is crafted with <span className="text-foreground font-medium">intention</span>.
              </p>
              <p>
                From corporate videos to cinematic projects, I bring a meticulous eye for detail and a deep understanding of pacing, rhythm, and emotional impact. My work <span className="text-primary font-medium">bridges the gap</span> between creative vision and technical execution.
              </p>
            </div>
          </Reveal>
          <div className="flex gap-16 pt-10 border-t border-foreground/10">
            <div className="space-y-2">
              <div className="text-3xl font-header font-bold tracking-tighter">2</div>
              <div className="text-[9px] uppercase tracking-widest text-primary font-bold">Years Experience</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;

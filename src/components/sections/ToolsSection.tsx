import { motion } from 'framer-motion';
import Reveal from '../Reveal';

interface Tool {
  name: string;
  icon: string;
}

const STANDARD_TOOLS: Tool[] = [
  { name: "Premiere Pro", icon: "https://upload.wikimedia.org/wikipedia/commons/4/40/Adobe_Premiere_Pro_CC_icon.svg" },
  { name: "After Effects", icon: "https://upload.wikimedia.org/wikipedia/commons/c/cb/Adobe_After_Effects_CC_icon.svg" },
  { name: "Photoshop", icon: "https://upload.wikimedia.org/wikipedia/commons/a/af/Adobe_Photoshop_CC_icon.svg" },
  { name: "Capcut", icon: "https://uxwing.com/wp-content/themes/uxwing/download/brands-and-social-media/capcut-icon.png" },
  { name: "Canva", icon: "https://uxwing.com/wp-content/themes/uxwing/download/brands-and-social-media/canva-icon.png" }
];

const AI_TOOLS: Tool[] = [
  { name: "ChatGPT", icon: "https://upload.wikimedia.org/wikipedia/commons/0/04/ChatGPT_logo.svg" },
  { name: "Flow", icon: "https://cdn.mos.cms.futurecdn.net/78wUGjCcUGrEhv8wfoCDoM-750-80.png.webp" },
  { name: "Gemini", icon: "https://upload.wikimedia.org/wikipedia/commons/8/8a/Google_Gemini_logo.svg" },
  { name: "Replit", icon: "https://img.icons8.com/?size=96&id=LQTr8UsXQ1jm&format=png" }
];

const ToolCard = ({ tool, index }: { tool: Tool; index: number }) => (
  <Reveal delay={index * 0.05}>
    <motion.div
      whileHover={{
        y: -12, scale: 1.05,
        borderColor: "hsl(217, 91%, 60%, 0.4)",
        boxShadow: "0 20px 40px -15px hsl(217, 91%, 60%, 0.2)",
        filter: "brightness(1.1)"
      }}
      className="glass px-4 sm:px-6 py-6 sm:py-10 rounded-2xl sm:rounded-[3rem] flex flex-col items-center gap-4 sm:gap-6 group transition-all duration-500 border-foreground/5"
    >
      <div className="w-10 h-10 flex items-center justify-center grayscale opacity-40 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700">
        <img src={tool.icon} alt={tool.name} className="max-w-full max-h-full object-contain" />
      </div>
      <span className="text-[7px] uppercase font-bold tracking-[0.3em] text-foreground/20 group-hover:text-foreground transition-colors">{tool.name}</span>
    </motion.div>
  </Reveal>
);

const ToolsSection = () => (
  <section id="tools" className="max-w-5xl mx-auto px-4 sm:px-6 py-20 sm:py-48 text-center">
    <Reveal>
      <h2 className="font-header text-4xl font-bold tracking-tight mb-6 italic">Toolkit.</h2>
      <p className="text-foreground/10 text-[9px] uppercase tracking-[0.4em] sm:tracking-[0.8em] mb-12 sm:mb-24 font-bold">Production Ecosystem</p>
    </Reveal>

    <div className="grid grid-cols-3 md:grid-cols-5 gap-3 sm:gap-8 md:gap-10 mb-16 sm:mb-40">
      {STANDARD_TOOLS.map((tool, i) => <ToolCard key={tool.name} tool={tool} index={i} />)}
    </div>

    <Reveal>
      <h2 className="font-header text-2xl font-bold tracking-[0.1em] mb-6 italic opacity-70">AI techstack i use.</h2>
      <p className="text-foreground/10 text-[9px] uppercase tracking-[0.3em] sm:tracking-[0.6em] mb-12 sm:mb-24 font-bold">Generative Pipeline</p>
    </Reveal>

    <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-8 md:gap-10">
      {AI_TOOLS.map((tool, i) => <ToolCard key={tool.name} tool={tool} index={i} />)}
    </div>
  </section>
);

export default ToolsSection;

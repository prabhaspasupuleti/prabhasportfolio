import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Crosshair, ArrowLeft } from 'lucide-react';
import VideoModal from '../VideoModal';

interface Video {
  id: string;
  title: string;
}

interface WorkCategory {
  id: string;
  title: string;
  description: string;
  coverThumbnail: string;
  videos: Video[];
}

const WORK_CATEGORIES: WorkCategory[] = [
  {
    id: "product",
    title: "Product Videos",
    description: "High-end commercial aesthetics and technical precision.",
    coverThumbnail: "https://vumbnail.com/1167764587.jpg",
    videos: [
      { id: "1167764587", title: "Cre8tve Studio" },
      { id: "1162432953", title: "Multywave Technologies" }
    ]
  },
  {
    id: "fanboy",
    title: "Fan Boy Edits",
    description: "Creative storytelling through fandom and cinematic rhythm.",
    coverThumbnail: "https://vumbnail.com/1162433037.jpg",
    videos: [
      { id: "1162433037", title: "MJ" },
      { id: "1162433568", title: "Multifandom" },
      { id: "1162433628", title: "Breaking Bad" },
      { id: "1162432990", title: "Cleanshot Multifandom" },
      { id: "1162433546", title: "Charithasree" }
    ]
  },
  {
    id: "ai",
    title: "AI Content",
    description: "Generative intelligence meets high-fidelity motion.",
    coverThumbnail: "https://vumbnail.com/1162433469.jpg",
    videos: [
      { id: "1162433469", title: "AI Sequence 01" },
      { id: "1162433438", title: "AI Sequence 02" },
      { id: "1162433499", title: "AI Sequence 03" },
      { id: "1162433515", title: "AI Sequence 04" },
      { id: "1162433347", title: "AI Sequence 05" },
      { id: "1162433256", title: "AI Sequence 06" },
      { id: "1162433233", title: "AI Sequence 07" },
      { id: "1162433316", title: "AI Sequence 08" }
    ]
  }
];

const WorksSection = () => {
  const [activeVideo, setActiveVideo] = useState<string | null>(null);
  const [selectedBin, setSelectedBin] = useState<WorkCategory | null>(null);

  return (
    <section id="works" className="max-w-7xl mx-auto px-4 sm:px-6 py-20 sm:py-40 min-h-[90vh]">
      <AnimatePresence>
        {activeVideo && (
          <VideoModal videoId={activeVideo} onClose={() => setActiveVideo(null)} />
        )}
      </AnimatePresence>

      <AnimatePresence mode="wait">
        {!selectedBin ? (
          <motion.div
            key="bins"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, filter: 'blur(20px)' }}
            transition={{ duration: 0.7, ease: [0.23, 1, 0.32, 1] }}
            className="text-center"
          >
            <div className="space-y-4 mb-12 sm:mb-24">
              <h2 className="font-header text-3xl sm:text-5xl font-bold tracking-tight italic">Project Bins.</h2>
              <p className="text-foreground/30 text-[10px] uppercase tracking-[0.3em] sm:tracking-[0.6em]">Select a volume to view items</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-12 text-left">
              {WORK_CATEGORIES.map((cat, idx) => (
                <motion.div
                  key={cat.id}
                  whileHover={{ y: -15, scale: 1.02 }}
                  onClick={() => setSelectedBin(cat)}
                  className="group cursor-pointer glass rounded-2xl sm:rounded-[3rem] p-3 sm:p-4 border border-foreground/5 shadow-2xl transition-all hover:border-primary/20"
                >
                  <div className="relative aspect-[4/5] rounded-xl sm:rounded-[2.5rem] overflow-hidden mb-6 sm:mb-10">
                    <img
                      src={cat.coverThumbnail}
                      alt={cat.title}
                      className="w-full h-full object-cover grayscale opacity-20 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-110 transition-all duration-[1.5s] ease-out"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background via-background/10 to-transparent" />
                  </div>
                  <div className="px-4 sm:px-6 pb-6 sm:pb-10 space-y-3 sm:space-y-4 text-center">
                    <div className="text-[8px] uppercase tracking-[0.4em] text-primary font-bold">Bin // 0{idx + 1}</div>
                    <h3 className="font-header text-2xl font-bold tracking-tight">{cat.title}</h3>
                    <p className="text-[11px] text-foreground/30 font-light leading-relaxed">{cat.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="grid"
            initial={{ opacity: 0, scale: 1.05, filter: 'blur(20px)' }}
            animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
            exit={{ opacity: 0, y: 30 }}
            transition={{ duration: 1, ease: [0.23, 1, 0.32, 1] }}
          >
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 sm:gap-12 mb-12 sm:mb-28">
              <button
                onClick={() => setSelectedBin(null)}
                className="flex items-center gap-4 text-foreground/30 hover:text-foreground transition-all group px-8 py-2 rounded-full glass border border-foreground/10"
              >
                <ArrowLeft size={16} className="group-hover:-translate-x-2 transition-transform" />
                <span className="text-[9px] uppercase font-bold tracking-[0.2em]">Exit Volume</span>
              </button>
              <div className="text-center md:text-right">
                <h2 className="font-header text-4xl font-bold tracking-tight italic">{selectedBin.title}</h2>
                <p className="text-foreground/20 text-[10px] uppercase tracking-[0.5em] mt-3">Active Bin // {selectedBin.id}</p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-14">
              {selectedBin.videos.map((video, vIdx) => (
                <motion.div
                  key={video.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: vIdx * 0.08 }}
                  onClick={() => setActiveVideo(video.id)}
                  className="group cursor-pointer space-y-6"
                >
                  <div className="relative aspect-video rounded-xl sm:rounded-[2.5rem] overflow-hidden glass border border-foreground/5 group-hover:border-primary/30 transition-all duration-700 hover:shadow-2xl">
                    <img
                      src={`https://vumbnail.com/${video.id}.jpg`}
                      className="w-full h-full object-cover opacity-40 group-hover:opacity-100 group-hover:scale-110 transition-all duration-[1.2s]"
                      alt={video.title}
                    />
                    <div className="absolute inset-0 bg-background/50 group-hover:bg-transparent transition-all duration-700" />
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500">
                      <div className="w-16 h-16 rounded-full bg-foreground text-background flex items-center justify-center scale-90 group-hover:scale-100 transition-transform duration-500 shadow-2xl">
                        <Play size={20} fill="currentColor" />
                      </div>
                    </div>
                  </div>
                  <div className="flex justify-between items-center px-4">
                    <h4 className="text-[11px] font-medium tracking-[0.1em] text-foreground/40 group-hover:text-foreground transition-colors uppercase truncate">
                      {video.title || "Untitled Sequence"}
                    </h4>
                    <Crosshair size={14} className="text-foreground/5 group-hover:text-primary transition-all" />
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default WorksSection;

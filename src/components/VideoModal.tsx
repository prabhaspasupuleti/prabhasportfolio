import { motion } from 'framer-motion';
import { X } from 'lucide-react';

interface VideoModalProps {
  videoId: string;
  onClose: () => void;
}

const VideoModal = ({ videoId, onClose }: VideoModalProps) => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    className="fixed inset-0 z-[300] flex items-center justify-center bg-background/98 backdrop-blur-2xl p-4 md:p-10"
  >
    <button onClick={onClose} className="absolute top-8 right-8 text-foreground/40 hover:text-foreground transition-colors z-[310]">
      <X size={32} strokeWidth={1} />
    </button>
    <motion.div
      initial={{ scale: 0.9, opacity: 0, y: 30 }}
      animate={{ scale: 1, opacity: 1, y: 0 }}
      exit={{ scale: 0.9, opacity: 0, y: 30 }}
      className="relative w-full max-w-6xl aspect-video rounded-3xl overflow-hidden glass shadow-2xl"
    >
      <iframe
        src={`https://player.vimeo.com/video/${videoId}?autoplay=1&badge=0&autopause=0&player_id=0&app_id=58479&color=3b82f6`}
        frameBorder="0"
        allow="autoplay; fullscreen; picture-in-picture"
        allowFullScreen
        className="absolute inset-0 w-full h-full"
        title="Video Player"
      />
    </motion.div>
  </motion.div>
);

export default VideoModal;

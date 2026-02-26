import { motion } from 'framer-motion';
import { ReactNode } from 'react';

interface RevealProps {
  children: ReactNode;
  delay?: number;
  x?: number;
  y?: number;
}

const Reveal = ({ children, delay = 0, x = 0, y = 20 }: RevealProps) => (
  <motion.div
    initial={{ opacity: 0, y, x, filter: 'blur(12px)', scale: 0.98 }}
    whileInView={{ opacity: 1, y: 0, x: 0, filter: 'blur(0px)', scale: 1 }}
    viewport={{ once: true, margin: "-50px" }}
    transition={{ duration: 1.2, delay, ease: [0.23, 1, 0.32, 1] }}
  >
    {children}
  </motion.div>
);

export default Reveal;

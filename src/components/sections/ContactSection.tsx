import { motion } from 'framer-motion';
import { Instagram, Twitter, MessageCircle } from 'lucide-react';
import Reveal from '../Reveal';

const ContactSection = () => (
  <section id="contact" className="min-h-screen flex flex-col items-center justify-center px-4 sm:px-6 text-center">
    <Reveal delay={0.2}>
      <h2 className="font-header text-3xl sm:text-5xl md:text-8xl font-bold tracking-tighter mb-12 sm:mb-24 uppercase">Let's connect.</h2>
    </Reveal>

    <div className="flex flex-col gap-12 items-center">
      <Reveal delay={0.3}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-2xl">
          <motion.a
            whileHover={{ y: -5, scale: 1.02, borderColor: "hsl(217, 91%, 60%, 0.3)" }}
            href="https://www.instagram.com/prabhas.pasupuleti?igsh=MXhpbXo1NmVlNW83bg%3D%3D"
            target="_blank"
            rel="noopener noreferrer"
            className="glass px-10 py-6 rounded-3xl flex items-center justify-center gap-4 hover:bg-foreground/5 transition-all group"
          >
            <Instagram size={20} className="text-foreground/40 group-hover:text-primary transition-colors" />
            <span className="text-xs font-medium uppercase tracking-widest">Instagram</span>
          </motion.a>
          <motion.a
            whileHover={{ y: -5, scale: 1.02, borderColor: "hsl(217, 91%, 60%, 0.3)" }}
            href="https://x.com/prabhasnaidu30"
            target="_blank"
            rel="noopener noreferrer"
            className="glass px-10 py-6 rounded-3xl flex items-center justify-center gap-4 hover:bg-foreground/5 transition-all group"
          >
            <Twitter size={20} className="text-foreground/40 group-hover:text-primary transition-colors" />
            <span className="text-xs font-medium uppercase tracking-widest">Twitter X</span>
          </motion.a>
        </div>
      </Reveal>

      <Reveal delay={0.4}>
        <motion.a
          whileHover={{ scale: 1.05, boxShadow: "0 20px 40px -10px hsl(0, 0%, 100%, 0.15)" }}
          whileTap={{ scale: 0.95 }}
          href="https://wa.me/918712165611"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-foreground text-background px-8 sm:px-16 py-4 sm:py-5 rounded-full text-xs font-bold transition-all flex items-center gap-4 shadow-2xl"
        >
          <MessageCircle size={20} fill="currentColor" />
          <span>DM ME ON WHATSAPP</span>
        </motion.a>
      </Reveal>
    </div>

    <div className="mt-32 opacity-10 flex gap-4 text-[8px] font-mono uppercase tracking-[0.4em]">
      <span>System // Online</span>
      <span>Channel // WhatsApp</span>
    </div>
  </section>
);

export default ContactSection;

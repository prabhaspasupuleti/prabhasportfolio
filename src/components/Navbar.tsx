import { Aperture, Settings } from 'lucide-react';

interface NavbarProps {
  onNavigate: (id: string) => void;
}

const Navbar = ({ onNavigate }: NavbarProps) => (
  <nav className="fixed top-0 w-full z-[100] px-4 sm:px-6 md:px-12 py-4 sm:py-8 flex justify-between items-center bg-background/10 backdrop-blur-md border-b border-foreground/5 shadow-sm">
    <div className="flex items-center gap-4">
      <Aperture size={14} className="text-primary animate-spin" style={{ animationDuration: '10s' }} />
      <div
        className="text-[10px] font-bold tracking-tight font-header uppercase cursor-pointer"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      >
        Prabhas<span className="text-primary">.P</span>
      </div>
    </div>
    <div className="hidden md:flex gap-10 glass px-12 py-3 rounded-full border border-foreground/5 shadow-xl">
      {['Home', 'About', 'Works', 'Tools', 'Contact'].map((item) => (
        <button
          key={item}
          onClick={() => onNavigate(item.toLowerCase())}
          className="text-[9px] font-medium uppercase tracking-[0.3em] text-foreground/40 hover:text-foreground transition-all"
        >
          {item}
        </button>
      ))}
    </div>
    <div className="flex items-center gap-4">
      <Settings size={12} className="opacity-20" />
    </div>
  </nav>
);

export default Navbar;

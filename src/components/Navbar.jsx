import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import LogoSVG from './LogoSVG';

const navLinks = [
  { href: '#about', label: 'পরিচয়' },
  { href: '#objectives', label: 'উদ্দেশ্য' },
  { href: '#team', label: 'টিম' },
  { href: '#activities', label: 'কার্যক্রম' },
  { href: '#meetings', label: 'সভা' },
];

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleJoin = () => {
    window.location.href = 'https://forms.gle/uP3twwYoMk9LZZvc9';
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-[1000] px-5 md:px-10 h-16 flex items-center justify-between transition-all duration-500 ${
      scrolled ? 'bg-[rgba(6,11,24,0.8)] backdrop-blur-[12px] border-b border-border shadow-lg' : 'bg-transparent border-b border-transparent'
    }`}>
      {/* Logo */}
      <a href="#hero" className="flex items-center gap-3 no-underline">
        <LogoSVG size={44} gradientId="navLg" />
        <div className="flex flex-col leading-none">
          <span className="font-teko text-[22px] font-bold text-accent tracking-[3px]">
            PC-RPI
          </span>
          <span className="font-mono text-[9px] text-muted tracking-[2px] uppercase">
            PROGRAMMING CLUB
          </span>
        </div>
      </a>

      {/* Desktop Links */}
      <div className="hidden md:flex gap-2">
        {navLinks.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className="text-muted no-underline text-sm font-medium px-4 py-2 rounded-lg transition-all duration-200 tracking-[0.5px] hover:text-accent hover:bg-[rgba(0,212,255,0.08)]"
          >
            {link.label}
          </a>
        ))}
      </div>

      {/* Desktop Button */}
      <button
        onClick={handleJoin}
        className="hidden md:block bg-gradient-to-br from-accent to-accent2 text-white border-none px-5 py-2 rounded-lg text-[13px] font-bold cursor-pointer font-bengali tracking-[0.5px] transition-opacity duration-200 hover:opacity-85"
      >
        যোগ দিন
      </button>

      {/* Mobile Menu Button */}
      <button
        className="md:hidden flex flex-col gap-1.5 bg-transparent border-none cursor-pointer p-2 z-50"
        onClick={() => setMobileOpen(!mobileOpen)}
      >
        <span className={`block w-6 h-0.5 bg-accent transition-all duration-300 ${mobileOpen ? 'rotate-45 translate-y-2' : ''}`} />
        <span className={`block w-6 h-0.5 bg-accent transition-all duration-300 ${mobileOpen ? 'opacity-0' : ''}`} />
        <span className={`block w-6 h-0.5 bg-accent transition-all duration-300 ${mobileOpen ? '-rotate-45 -translate-y-2' : ''}`} />
      </button>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-16 left-0 right-0 bg-[rgba(6,11,24,0.98)] backdrop-blur-[20px] border-b border-border flex flex-col items-center py-4 gap-2 md:hidden"
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="text-muted no-underline text-base font-medium px-6 py-2.5 rounded-lg transition-all duration-200 hover:text-accent hover:bg-[rgba(0,212,255,0.08)] w-[90%] text-center"
              >
                {link.label}
              </a>
            ))}
            <button
              onClick={handleJoin}
              className="bg-gradient-to-br from-accent to-accent2 text-white border-none px-6 py-2.5 rounded-lg text-sm font-bold cursor-pointer font-bengali mt-2 w-[90%]"
            >
              যোগ দিন
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;

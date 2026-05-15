import { motion } from 'framer-motion';
import LogoSVG from './LogoSVG';

const CtaBanner = () => {
  const handleJoin = () => {
    window.location.href = 'https://forms.gle/uP3twwYoMk9LZZvc9';
  };

  return (
    <section className="w-full bg-bg border-y border-[rgba(255,255,255,0.05)] py-4">
      <div className="max-w-[1200px] w-full mx-auto px-5 md:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Left: Logo & Text */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="flex items-center gap-3"
        >
          <LogoSVG size={32} gradientId="ctaLg" />
          <div className="font-teko text-2xl font-bold text-accent tracking-[2px] leading-none mt-1">
            PC-RPI
          </div>
        </motion.div>

        {/* Center: Decorative line */}
        <div className="hidden md:flex flex-1 items-center justify-center">
          <div className="h-px w-full max-w-[200px] bg-gradient-to-r from-transparent via-[rgba(255,255,255,0.1)] to-transparent" />
        </div>

        {/* Right: Button */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <button
            onClick={handleJoin}
            className="bg-gradient-to-br from-accent to-accent2 text-white border-none px-6 py-2.5 rounded-lg text-sm font-bold cursor-pointer font-bengali transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_4px_15px_rgba(0,212,255,0.3)]"
          >
            যোগ দিন
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default CtaBanner;

import { motion } from 'framer-motion';
import LogoSVG from './LogoSVG';

const CtaBanner = () => {
  const handleJoin = () => {
    window.location.href = 'https://forms.gle/uP3twwYoMk9LZZvc9';
  };

  return (
    <section className="bg-bg border-y border-[rgba(255,255,255,0.05)] py-4 px-5 md:px-10">
      <div className="max-w-[1100px] mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Left: Logo & Text */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="flex items-center gap-3"
        >
          <LogoSVG size={32} gradientId="ctaLg" />
          <div className="font-teko text-[1.5rem] font-bold text-accent tracking-[2px] leading-none mt-1">
            PC-RPI
          </div>
        </motion.div>

        {/* Center: Decorative dots/line (optional, as seen in image it's just empty or has some faint links) */}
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
            className="bg-gradient-to-br from-accent to-accent2 text-white border-none px-6 py-2.5 rounded-[8px] text-[13px] font-bold cursor-pointer font-bengali transition-all duration-200 hover:-translate-y-[2px] hover:shadow-[0_4px_15px_rgba(0,212,255,0.3)]"
          >
            যোগ দিন
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default CtaBanner;

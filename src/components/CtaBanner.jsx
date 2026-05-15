import { motion } from 'framer-motion';
import LogoSVG from './LogoSVG';
import ShinyButton from './ShinyButton';

const CtaBanner = () => {
  const handleJoin = () => {
    window.location.href = 'https://forms.gle/uP3twwYoMk9LZZvc9';
  };

  return (
    <section className="w-full bg-bg border-y border-white/10 py-5 flex justify-center">

      <div className="max-w-[1200px] w-full mx-auto px-5 md:px-8 flex flex-col md:flex-row items-center justify-between gap-6">

        {/* Left */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="flex items-center gap-4"
        >
          <LogoSVG size={34} gradientId="ctaLg" />

          <div className="flex flex-col sm:flex-row sm:items-center gap-2 font-teko">
            <span className="text-2xl font-bold text-accent tracking-[2px]">
              PC-RPI
            </span>

            <span className="hidden sm:block text-muted text-[10px] tracking-[2px] uppercase border-l border-white/10 pl-3">
              Programming Club - RPI <br />
              <span className="text-[8px] opacity-70">
                Rangpur Polytechnic Institute
              </span>
            </span>
          </div>
        </motion.div>

        {/* Middle Line */}
        <div className="hidden md:flex flex-1 justify-center">
          <div className="h-px w-full max-w-[220px] bg-gradient-to-r from-transparent via-white/10 to-transparent" />
        </div>

        {/* Right Button */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <ShinyButton onClick={handleJoin}>
            যোগ দিন
          </ShinyButton>
        </motion.div>

      </div>
    </section>
  );
};

export default CtaBanner;
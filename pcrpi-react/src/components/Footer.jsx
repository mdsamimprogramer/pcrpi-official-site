import LogoSVG from './LogoSVG';

const Footer = () => {
  return (
    <footer className="w-full bg-bg border-t border-[rgba(255,255,255,0.05)] pt-16 pb-8 text-center flex flex-col items-center">
      <div className="w-full max-w-[1200px] mx-auto px-5 md:px-8">
        {/* Logo */}
        <div className="flex items-center justify-center gap-3.5 mb-4">
          <LogoSVG size={40} gradientId="footerLg" />
          <div className="font-teko text-3xl font-bold text-accent tracking-[4px]">
            PC-RPI
          </div>
        </div>

        {/* Tagline */}
        <div className="text-muted text-sm mb-6">
          Programming Club — Rangpur Polytechnic Institute
        </div>

        {/* Info */}
        <div className="text-muted text-[13px] leading-loose space-y-0.5">
          <div>📍 Rangpur Polytechnic Institute, Rangpur, Bangladesh</div>
          <div>🏛️ Computer Science &amp; Technology Department</div>
          <div>📅 প্রতিষ্ঠা: ২০২৫ সাল (১৪৪৭ হিজরি)</div>
          <div>💬 স্লোগান: শেখো, শেয়ার করো, সৃষ্টি করো</div>
        </div>

        {/* Bottom */}
        <div className="w-full mt-10 pt-5 border-t border-[rgba(255,255,255,0.05)] text-muted text-xs font-mono">
          PC-RPI © {new Date().getFullYear()} — Learn, Share, Create
        </div>
      </div>
    </footer>
  );
};

export default Footer;

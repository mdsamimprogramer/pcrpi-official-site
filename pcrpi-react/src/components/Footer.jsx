import LogoSVG from './LogoSVG';

const Footer = () => {
  return (
    <footer className="bg-bg border-t border-[rgba(255,255,255,0.05)] px-5 md:px-10 pt-[60px] pb-[32px] text-center">
      {/* Logo */}
      <div className="flex items-center justify-center gap-3.5 mb-4">
        <LogoSVG size={40} gradientId="footerLg" />
        <div className="font-teko text-[2rem] font-bold text-accent tracking-[4px]">
          PC-RPI
        </div>
      </div>

      {/* Tagline */}
      <div className="text-muted text-[0.9rem] mb-[24px]">
        Programming Club — Rangpur Polytechnic Institute
      </div>

      {/* Info */}
      <div className="text-muted text-[0.85rem] leading-[2.2] space-y-0.5">
        <div>📍 Rangpur Polytechnic Institute, Rangpur, Bangladesh</div>
        <div>🏛️ Computer Science &amp; Technology Department</div>
        <div>📅 প্রতিষ্ঠা: ২০২৫ সাল (১৪৪৭ হিজরি)</div>
        <div>💬 স্লোগান: শেখো, শেয়ার করো, সৃষ্টি করো</div>
      </div>

      {/* Bottom */}
      <div className="mt-[36px] pt-[20px] border-t border-[rgba(255,255,255,0.05)] text-muted text-[0.8rem] font-mono">
        PC-RPI © 2025 — Learn, Share, Create
      </div>
    </footer>
  );
};

export default Footer;

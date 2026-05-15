import LogoSVG from './LogoSVG';

const Footer = () => {
  return (
    <footer className="w-full bg-bg border-t border-white/5 py-20 text-center relative overflow-hidden">
      {/* Decorative background glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-accent/5 blur-[120px] rounded-full -z-10" />

      <div className="container-custom">
        {/* Logo Section */}
        <div className="flex flex-col items-center mb-12">
          <div className="w-20 h-20 bg-white/5 rounded-2xl flex items-center justify-center p-4 border border-white/10 mb-6 group hover:border-accent/40 transition-all duration-500">
            <LogoSVG size={48} gradientId="footerLg" />
          </div>
          <h2 className="font-teko text-5xl font-bold text-accent tracking-[6px] uppercase mb-2">
            PC-RPI
          </h2>
          <p className="font-mono text-[10px] text-muted tracking-[5px] uppercase opacity-60">
            Programming Club — Rangpur Polytechnic Institute
          </p>
        </div>

        {/* Links/Info Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto mb-16 text-muted text-sm border-y border-white/5 py-10">
          <div className="flex flex-col items-center gap-3 group">
            <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-lg group-hover:bg-accent/10 group-hover:text-accent transition-all duration-300">📍</div>
            <span>Rangpur Polytechnic Institute<br />Rangpur, Bangladesh</span>
          </div>
          <div className="flex flex-col items-center gap-3 group">
            <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-lg group-hover:bg-accent/10 group-hover:text-accent transition-all duration-300">🏛️</div>
            <span>Computer Science & Technology<br />RPI, Rangpur</span>
          </div>
          <div className="flex flex-col items-center gap-3 group">
            <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-lg group-hover:bg-accent/10 group-hover:text-accent transition-all duration-300">🌐</div>
            <span>Slogan: Learn, Share, Create<br />শেখো, শেয়ার করো, সৃষ্টি করো</span>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 font-mono text-[10px] text-muted tracking-widest uppercase opacity-40 hover:opacity-100 transition-opacity">
          <div>PC-RPI © {new Date().getFullYear()} — All Rights Reserved</div>
          <div className="flex gap-6">
            <a href="#" className="hover:text-accent transition-colors">Facebook</a>
            <a href="#" className="hover:text-accent transition-colors">GitHub</a>
            <a href="#" className="hover:text-accent transition-colors">LinkedIn</a>
          </div>
          <div>Developed with ❤️ for RPI</div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

const LogoLargeSVG = () => (
  <svg className="w-[90px] h-[90px] mb-3" viewBox="0 0 90 90" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect width="90" height="90" rx="22" fill="url(#lgg)" />
    <text x="45" y="34" fontFamily="JetBrains Mono, monospace" fontSize="15" fontWeight="700" fill="white" textAnchor="middle">
      {'</>'}
    </text>
    <text x="45" y="58" fontFamily="JetBrains Mono, monospace" fontSize="13" fontWeight="700" fill="rgba(255,255,255,0.95)" textAnchor="middle">
      PC
    </text>
    <text x="45" y="74" fontFamily="JetBrains Mono, monospace" fontSize="10" fill="rgba(255,255,255,0.7)" textAnchor="middle">
      RPI
    </text>
    <defs>
      <linearGradient id="lgg" x1="0" y1="0" x2="90" y2="90">
        <stop offset="0%" stopColor="#6c63ff" />
        <stop offset="50%" stopColor="#3b82f6" />
        <stop offset="100%" stopColor="#00d4ff" />
      </linearGradient>
    </defs>
  </svg>
);

export default LogoLargeSVG;

const LogoSVG = ({ size = 44, gradientId = 'lg1' }) => (
  <svg width={size} height={size} viewBox="0 0 44 44" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect width="44" height="44" rx="10" fill={`url(#${gradientId})`} />
    <text x="22" y="17" fontFamily="JetBrains Mono, monospace" fontSize="7" fontWeight="700" fill="white" textAnchor="middle">
      {'</>'}
    </text>
    <text x="22" y="29" fontFamily="JetBrains Mono, monospace" fontSize="6" fontWeight="700" fill="rgba(255,255,255,0.8)" textAnchor="middle">
      PC
    </text>
    <text x="22" y="38" fontFamily="JetBrains Mono, monospace" fontSize="5" fill="rgba(255,255,255,0.6)" textAnchor="middle">
      RPI
    </text>
    <defs>
      <linearGradient id={gradientId} x1="0" y1="0" x2="44" y2="44">
        <stop offset="0%" stopColor="#6c63ff" />
        <stop offset="100%" stopColor="#00d4ff" />
      </linearGradient>
    </defs>
  </svg>
);

export default LogoSVG;

const SectionHead = ({ tag, title, description }) => (
  <div className="text-center mb-16 px-4">
    <div className="inline-flex items-center justify-center gap-3 px-4 py-1 rounded-full bg-accent/5 border border-accent/10 mb-4">
      <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
      <span className="font-mono text-[10px] text-accent tracking-[4px] uppercase font-bold">
        {tag}
      </span>
      <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
    </div>
    <h2 className="font-teko text-[clamp(2.5rem,6vw,3.8rem)] font-bold leading-tight uppercase tracking-wide text-white">
      {title}
    </h2>
    {description && (
      <div className="w-20 h-1 bg-gradient-to-r from-transparent via-accent to-transparent mx-auto mt-4 mb-6 opacity-30" />
    )}
    {description && (
      <p className="text-muted text-[clamp(0.9rem,2vw,1rem)] max-w-[700px] mx-auto leading-relaxed">
        {description}
      </p>
    )}
  </div>
);

export default SectionHead;

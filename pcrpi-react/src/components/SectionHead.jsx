const SectionHead = ({ tag, title, description }) => (
  <div className="text-center mb-15">
    <div className="font-mono text-[11px] text-accent tracking-[3px] uppercase mb-2.5 flex items-center justify-center gap-2">
      <span className="text-border2">—</span>
      {tag}
      <span className="text-border2">—</span>
    </div>
    <h2 className="font-teko text-[clamp(2rem,5vw,3rem)] font-bold leading-tight">
      {title}
    </h2>
    {description && (
      <p className="text-muted mt-2.5 text-base max-w-[600px] mx-auto">
        {description}
      </p>
    )}
  </div>
);

export default SectionHead;

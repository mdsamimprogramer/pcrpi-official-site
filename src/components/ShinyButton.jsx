import { motion } from 'framer-motion';

const ShinyButton = ({ 
  children, 
  onClick, 
  className = "", 
  variant = "primary", // primary, secondary, ghost
  size = "md", // sm, md, lg
  fullWidth = false,
  type = "button"
}) => {
  const baseStyles = "relative overflow-hidden font-bold cursor-pointer transition-all duration-300 flex items-center justify-center gap-2 group";
  
  const variants = {
    primary: "bg-gradient-to-r from-accent via-accent to-accent2 text-white shadow-[0_4px_15px_rgba(0,212,255,0.3)] hover:shadow-[0_8px_25px_rgba(0,212,255,0.5)] border-none",
    secondary: "bg-white/5 backdrop-blur-md border border-white/10 text-white hover:bg-white/10 hover:border-white/20",
    ghost: "bg-transparent text-slate-300 hover:text-accent hover:bg-accent/5 border-none",
  };

  const sizes = {
    sm: "px-4 py-2 text-xs rounded-lg",
    md: "px-7 py-3 text-sm rounded-full",
    lg: "px-10 py-4 text-base rounded-2xl",
  };

  return (
    <motion.button
      type={type}
      onClick={onClick}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${fullWidth ? 'w-full' : ''} ${className}`}
    >
      {/* Background Shimmer Effect */}
      {variant === 'primary' && (
        <motion.div
          initial={{ left: '-100%' }}
          whileHover={{ left: '100%' }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          className="absolute top-0 w-1/2 h-full bg-gradient-to-r from-transparent via-white/30 to-transparent skew-x-[-25deg] pointer-events-none"
        />
      )}

      {/* Secondary/Ghost Hover Glow */}
      {(variant === 'secondary' || variant === 'ghost') && (
        <div className="absolute inset-0 bg-accent/0 group-hover:bg-accent/5 transition-colors duration-300" />
      )}

      {/* Button Content */}
      <span className="relative z-10 flex items-center gap-2">
        {children}
      </span>

      {/* Ripple/Glow effect on click */}
      <motion.div
        className="absolute inset-0 bg-white/20 opacity-0 pointer-events-none"
        initial={{ scale: 0, opacity: 0 }}
        whileTap={{ scale: 1.5, opacity: 1, transition: { duration: 0.4 } }}
      />
    </motion.button>
  );
};

export default ShinyButton;

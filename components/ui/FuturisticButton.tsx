import React from 'react';
import { WHATSAPP_LINK } from '../../constants';

interface FuturisticButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'outline';
  className?: string;
  onClick?: () => void;
  fullWidth?: boolean;
}

const FuturisticButton: React.FC<FuturisticButtonProps> = ({ 
  children, 
  variant = 'primary', 
  className = '', 
  onClick,
  fullWidth = false 
}) => {
  const baseStyles = "relative px-8 py-4 font-display font-bold text-sm tracking-widest uppercase transition-all duration-300 clip-path-slant group overflow-hidden";
  
  const variants = {
    primary: "bg-brand-orange text-white hover:bg-orange-600 shadow-[0_0_15px_rgba(255,85,0,0.4)] hover:shadow-[0_0_25px_rgba(255,85,0,0.6)] border border-brand-orange",
    secondary: "bg-white text-black hover:bg-gray-200 border border-white",
    outline: "bg-transparent text-brand-orange border border-brand-orange hover:bg-brand-orange/10"
  };

  const handleClick = () => {
    if (onClick) {
      onClick();
    } else {
      window.open(WHATSAPP_LINK, '_blank');
    }
  };

  return (
    <button 
      onClick={handleClick}
      className={`${baseStyles} ${variants[variant]} ${fullWidth ? 'w-full' : ''} ${className}`}
    >
      <span className="relative z-10 flex items-center justify-center gap-2">
        {children}
      </span>
      {/* Glow effect overlay */}
      <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-12" />
    </button>
  );
};

export default FuturisticButton;
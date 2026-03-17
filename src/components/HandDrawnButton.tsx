import React from 'react';

export const wobbly = "255px 15px 225px 15px / 15px 225px 15px 255px";
export const wobblyMd = "25px 55px 25px 55px / 55px 25px 55px 25px";
export const wobblySm = "15px 35px 15px 35px / 35px 15px 35px 15px";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'accent' | 'pencil';
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
}

export const HandDrawnButton: React.FC<ButtonProps> = ({ 
  variant = 'primary', 
  size = 'md', 
  children, 
  className = '', 
  style,
  ...props 
}) => {
  const baseStyles = "border-[3px] border-pencil-black font-hand-heading transition-all cursor-pointer inline-flex items-center justify-center gap-2";
  
  const variants = {
    primary: "bg-white text-pencil-black shadow-hard hover:bg-marker-red hover:text-white hover:shadow-hard-sm hover:translate-x-[2px] hover:translate-y-[2px] active:shadow-none active:translate-x-[4px] active:translate-y-[4px]",
    secondary: "bg-white text-pencil-black shadow-hard hover:bg-pen-blue hover:text-white hover:shadow-hard-sm hover:translate-x-[2px] hover:translate-y-[2px] active:shadow-none active:translate-x-[4px] active:translate-y-[4px]",
    accent: "bg-postit-yellow text-pencil-black shadow-hard hover:bg-marker-red hover:text-white hover:shadow-hard-sm hover:translate-x-[2px] hover:translate-y-[2px] active:shadow-none active:translate-x-[4px] active:translate-y-[4px]",
    pencil: "bg-pencil-black text-white shadow-hard hover:bg-marker-red hover:shadow-hard-sm hover:translate-x-[2px] hover:translate-y-[2px] active:shadow-none active:translate-x-[4px] active:translate-y-[4px]"
  };

  const sizes = {
    sm: "px-4 py-1 text-lg",
    md: "px-6 py-2 text-xl",
    lg: "px-10 py-4 text-2xl"
  };

  const borderRadius = size === 'lg' ? wobbly : (size === 'md' ? wobblyMd : wobblySm);

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
      style={{ borderRadius, ...style }}
      {...props}
    >
      {children}
    </button>
  );
};

import React from 'react';
import { wobblySm } from './HandDrawnButton';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement | HTMLTextAreaElement> {
  label?: string;
  isTextArea?: boolean;
}

export const HandDrawnInput: React.FC<InputProps> = ({ 
  label, 
  isTextArea = false, 
  className = '', 
  ...props 
}) => {
  const baseStyles = "w-full px-4 py-3 bg-paper-bg border-[3px] border-pencil-black focus:outline-none focus:border-pen-blue focus:ring-4 focus:ring-pen-blue/10 transition-all font-hand-body text-xl";
  
  const InputComponent = isTextArea ? 'textarea' : 'input';

  return (
    <div className="space-y-2">
      {label && <label className="text-xl font-hand-heading text-pencil-black block">{label}</label>}
      {/* @ts-ignore */}
      <InputComponent 
        className={`${baseStyles} ${className} ${isTextArea ? 'resize-none' : ''}`}
        style={{ borderRadius: wobblySm }}
        {...props}
      />
    </div>
  );
};

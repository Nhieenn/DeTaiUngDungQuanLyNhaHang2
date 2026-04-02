import React, { useState, useEffect } from 'react';
import { Delete, Eraser, Fingerprint } from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface LoginViewProps {
  onLoginSuccess: (staffId: string) => void;
}

const LoginView: React.FC<LoginViewProps> = ({ onLoginSuccess }) => {
  const [pin, setPin] = useState<string>('');
  const [error, setError] = useState<boolean>(false);
  const PIN_LENGTH = 6;

  const handleNumberClick = (num: string) => {
    if (pin.length < PIN_LENGTH) {
      setPin(prev => prev + num);
      setError(false);
    }
  };

  const handleDelete = () => {
    setPin(prev => prev.slice(0, -1));
    setError(false);
  };

  const handleClear = () => {
    setPin('');
    setError(false);
  };

  useEffect(() => {
    if (pin.length === PIN_LENGTH) {
      // Mock validation: 123456 or any 6 digits for now
      if (pin === '123456' || pin.length === 6) {
        setTimeout(() => {
          onLoginSuccess('staff-001');
        }, 300);
      } else {
        setError(true);
        setTimeout(() => setPin(''), 500);
      }
    }
  }, [pin, onLoginSuccess]);

  const NumberButton = ({ val, icon }: { val?: string, icon?: React.ReactNode }) => (
    <button
      onClick={() => val ? handleNumberClick(val) : null}
      className="w-20 h-20 flex items-center justify-center bg-white border-2 border-text-main/5 rounded-2xl text-2xl font-extrabold shadow-neubrutalism hover:bg-neutral-bg active:scale-90 transition-all group"
    >
      {icon ? <span className="group-hover:scale-110 transition-transform">{icon}</span> : val}
    </button>
  );

  return (
    <div className="min-h-screen bg-neutral-bg flex flex-col items-center justify-center p-6 font-sans select-none">
      <div className="w-full max-w-md bg-white p-10 rounded-[40px] shadow-neubrutalism border-2 border-text-main/5 flex flex-col items-center">
        {/* Logo/Icon */}
        <div className="w-20 h-20 bg-primary-light rounded-3xl flex items-center justify-center text-primary-dark mb-6 shadow-sm">
          <Fingerprint size={48} strokeWidth={2.5} />
        </div>

        <h1 className="text-3xl font-extrabold font-display text-text-main mb-2">Enter PIN</h1>
        <p className="text-text-muted text-sm font-medium mb-10">Scan your badge or enter your 6-digit PIN</p>

        {/* PIN Display */}
        <div className="flex gap-4 mb-12">
          {Array.from({ length: PIN_LENGTH }).map((_, i) => (
            <div
              key={i}
              className={cn(
                "w-4 h-4 rounded-full border-2 transition-all duration-200",
                pin.length > i ? "bg-primary-mint border-primary-mint scale-125" : "bg-border-subtle border-border-subtle",
                error && "bg-tertiary-coral border-tertiary-coral animate-pulse"
              )}
            />
          ))}
        </div>

        {/* Numpad Grid */}
        <div className="grid grid-cols-3 gap-6">
          <NumberButton val="1" />
          <NumberButton val="2" />
          <NumberButton val="3" />
          
          <NumberButton val="4" />
          <NumberButton val="5" />
          <NumberButton val="6" />
          
          <NumberButton val="7" />
          <NumberButton val="8" />
          <NumberButton val="9" />
          
          <button
            onClick={handleClear}
            className="w-20 h-20 flex items-center justify-center bg-white border-2 border-text-main/5 rounded-2xl text-tertiary-coral shadow-neubrutalism hover:bg-tertiary-coral/5 active:scale-90 transition-all"
          >
            <Eraser size={28} />
          </button>
          <NumberButton val="0" />
          <button
            onClick={handleDelete}
            className="w-20 h-20 flex items-center justify-center bg-white border-2 border-text-main/5 rounded-2xl text-text-muted shadow-neubrutalism hover:bg-neutral-bg active:scale-90 transition-all"
          >
            <Delete size={28} />
          </button>
        </div>
        
        <p className="mt-12 text-[10px] text-text-muted uppercase font-bold tracking-widest opacity-50">
          Elevated POS v1.0.0 • Secure Terminal
        </p>
      </div>
    </div>
  );
};

export default LoginView;

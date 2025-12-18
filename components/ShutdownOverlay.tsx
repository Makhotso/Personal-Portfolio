import React, { useState, useEffect } from 'react';
import { Power, RefreshCw, AlertTriangle } from 'lucide-react';

interface ShutdownOverlayProps {
  isTriggered: boolean;
  onReset: () => void;
}

const ShutdownOverlay: React.FC<ShutdownOverlayProps> = ({ isTriggered, onReset }) => {
  const [isOff, setIsOff] = useState(false);
  const [countdown, setCountdown] = useState(3);

  useEffect(() => {
    if (isTriggered && countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
      return () => clearTimeout(timer);
    } else if (isTriggered && countdown === 0) {
      const timer = setTimeout(() => setIsOff(true), 500);
      return () => clearTimeout(timer);
    }
  }, [isTriggered, countdown]);

  const handleReboot = () => {
    setIsOff(false);
    setCountdown(3);
    onReset();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (!isTriggered) return null;

  if (isOff) {
    return (
      <div className="fixed inset-0 z-[2000] bg-black flex flex-col items-center justify-center font-mono p-4">
        <div className="text-primary-400 mb-8 animate-pulse text-2xl">_</div>
        <button 
          onClick={handleReboot}
          className="flex items-center gap-2 px-6 py-3 border border-slate-800 text-slate-500 hover:text-primary-400 hover:border-primary-400/50 transition-all group"
        >
          <RefreshCw className="w-4 h-4 group-hover:rotate-180 transition-transform duration-500" />
          <span>REBOOT_SYSTEM</span>
        </button>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-[2000] bg-black/95 backdrop-blur-md flex flex-col items-center justify-center font-mono p-4 text-red-500">
      <div className="max-w-md w-full border border-red-500/30 p-8 bg-red-500/5 shadow-[0_0_50px_rgba(239,68,68,0.1)]">
          <div className="flex items-center gap-3 mb-6">
              <AlertTriangle className="w-8 h-8 animate-pulse" />
              <h2 className="text-2xl font-bold tracking-tighter uppercase">Termination_Sequence</h2>
          </div>
          <div className="space-y-2 text-sm mb-8">
              <p className="flex justify-between"><span>> Sending SIGTERM...</span> <span className="text-green-500">[OK]</span></p>
              <p className="flex justify-between"><span>> Clearing cache...</span> <span className="text-green-500">[OK]</span></p>
              <p className="flex justify-between"><span>> Powering down...</span> <span className="text-green-500">[OK]</span></p>
              <p className="mt-6 text-2xl font-black text-center">SYSTEM OFF IN {countdown}</p>
          </div>
          <div className="w-full h-1 bg-slate-900 overflow-hidden">
              <div 
                  className="h-full bg-red-500 transition-all duration-1000 ease-linear" 
                  style={{ width: `${(countdown / 3) * 100}%` }}
              ></div>
          </div>
      </div>
    </div>
  );
};

export default ShutdownOverlay;
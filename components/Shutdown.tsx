import React, { useState, useEffect } from 'react';
import { Power, Terminal, RefreshCw, AlertTriangle, Loader2 } from 'lucide-react';

const Shutdown: React.FC = () => {
  const [isShuttingDown, setIsShuttingDown] = useState(false);
  const [isOff, setIsOff] = useState(false);
  const [countdown, setCountdown] = useState(3);

  const handleShutdown = () => {
    setIsShuttingDown(true);
  };

  useEffect(() => {
    if (isShuttingDown && countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
      return () => clearTimeout(timer);
    } else if (isShuttingDown && countdown === 0) {
      const timer = setTimeout(() => setIsOff(true), 500);
      return () => clearTimeout(timer);
    }
  }, [isShuttingDown, countdown]);

  const handleReboot = () => {
    setIsOff(false);
    setIsShuttingDown(false);
    setCountdown(3);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (isOff) {
    return (
      <div className="fixed inset-0 z-[1000] bg-black flex flex-col items-center justify-center font-mono p-4">
        <div className="text-primary-400 mb-8 animate-pulse">_</div>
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

  if (isShuttingDown) {
    return (
      <div className="fixed inset-0 z-[1000] bg-black/95 backdrop-blur-md flex flex-col items-center justify-center font-mono p-4 text-red-500">
        <div className="max-w-md w-full border border-red-500/30 p-8 bg-red-500/5">
            <div className="flex items-center gap-3 mb-6">
                <AlertTriangle className="w-8 h-8 animate-pulse" />
                <h2 className="text-2xl font-bold tracking-tighter">TERMINATION_SEQUENCE</h2>
            </div>
            <div className="space-y-2 text-sm mb-8">
                <p className="flex justify-between"><span>> SIGTERM signal sent...</span> <span className="text-green-500">[OK]</span></p>
                <p className="flex justify-between"><span>> Unmounting file systems...</span> <span className="text-green-500">[OK]</span></p>
                <p className="flex justify-between"><span>> Closing active sessions...</span> <span className="text-green-500">[OK]</span></p>
                <p className="mt-4 text-xl font-bold text-center">SHUTDOWN IN {countdown}...</p>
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
  }

  return (
    <section className="py-24 border-t border-slate-900 bg-black/50 font-mono relative overflow-hidden">
      {/* Background Warning Pattern */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none select-none overflow-hidden rotate-12 scale-150">
        <div className="whitespace-nowrap text-red-500 text-9xl font-black">
          WARNING SHUTDOWN WARNING SHUTDOWN WARNING SHUTDOWN
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 border border-red-500/30 bg-red-500/10 text-red-500 text-[10px] font-bold uppercase tracking-widest mb-8 rounded-full">
           <AlertTriangle className="w-3 h-3" />
           Critical System Utility
        </div>

        <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 tracking-tighter">
          End Session?
        </h2>
        
        <p className="text-slate-500 mb-12 max-w-lg mx-auto leading-relaxed">
          Executing the shutdown command will terminate the current browsing process and clear the environment buffer.
        </p>

        <button 
          onClick={handleShutdown}
          className="group relative inline-flex items-center gap-3 px-12 py-5 bg-transparent border-2 border-red-600 text-red-600 hover:bg-red-600 hover:text-white transition-all duration-300 font-black tracking-[0.2em] shadow-[0_0_30px_rgba(220,38,38,0.2)] hover:shadow-[0_0_50px_rgba(220,38,38,0.5)] overflow-hidden"
        >
          <div className="absolute inset-0 bg-red-600 translate-y-full group-hover:translate-y-0 transition-transform duration-300 -z-10"></div>
          <Power className="w-6 h-6" />
          SHUTDOWN
        </button>

        <div className="mt-12 flex justify-center gap-8 text-[10px] text-slate-700 font-bold uppercase tracking-widest">
           <span className="flex items-center gap-1"><Terminal className="w-3 h-3" /> dev_null</span>
           <span className="flex items-center gap-1"><RefreshCw className="w-3 h-3" /> runtime_v1.0.4</span>
        </div>
      </div>
    </section>
  );
};

export default Shutdown;
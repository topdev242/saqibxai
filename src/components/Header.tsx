import { useState, useEffect } from 'react';
import { PERSONAL_INFO } from '../data';
import { Cpu, Phone, Clock as ClockBadge } from 'lucide-react';

export default function Header() {
  const [systime, setSystime] = useState('');

  // Clock mechanism
  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      const options: Intl.DateTimeFormatOptions = {
        timeZone: 'Asia/Karachi',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false,
      };
      setSystime(new Intl.DateTimeFormat('en-US', options).format(now));
    };

    updateClock();
    const timer = setInterval(updateClock, 1000);
    return () => clearInterval(timer);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const menuTabs = [
    { label: 'HOME', id: 'home' },
    { label: 'BIOGRAPHY', id: 'about' },
    { label: 'TELEMETRY', id: 'skills' },
    { label: 'COMPILER', id: 'compiler' },
    { label: 'ROADMAP', id: 'roadmap' },
    { label: 'MUSEUM', id: 'gallery' },
    { label: 'AI DIGITAL TWIN', id: 'chat' },
  ];

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-[#ecf0f3]/90 backdrop-blur-md border-b border-slate-200/70 shadow-[0_2px_12px_rgba(163,177,198,0.2)] transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 md:px-8 h-16 flex items-center justify-between">
        
        {/* Creative brand icon launcher */}
        <div 
          onClick={() => scrollToSection('home')} 
          className="flex items-center gap-2.5 cursor-pointer group"
        >
          <div className="w-9 h-9 rounded-xl neu-raised flex items-center justify-center transition-all group-hover:scale-105 active:scale-95 border border-white">
            <div className="w-4 h-4 rounded-full bg-[#ff8e94] animate-pulse shadow-[0_0_8px_#ff8e94]" />
          </div>
          <div className="flex flex-col">
            <span className="font-display text-base font-black tracking-widest uppercase text-slate-800">
              {PERSONAL_INFO.brandName.split(' ')[0]}
              <span className="text-[#ff8e94] font-black">.{PERSONAL_INFO.brandName.split(' ')[1]}</span>
            </span>
            <span className="font-mono text-[8px] tracking-widest text-slate-500 font-bold -mt-0.5">
              CREATIVE VISION ENGINE
            </span>
          </div>
        </div>

        {/* Mid section desktop navigation linkages */}
        <nav className="hidden lg:flex items-center gap-1 bg-slate-200/40 p-1 rounded-2xl border border-white/50 shadow-inner">
          {menuTabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => scrollToSection(tab.id)}
              className="px-2 xl:px-3 py-1.5 rounded-xl font-mono text-[9px] uppercase tracking-widest text-slate-600 hover:text-[#ff8e94] hover:bg-white/70 active:scale-95 transition-all duration-200"
            >
              {tab.label}
            </button>
          ))}
          <a
            href="https://saqib.zone.id"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden xl:flex px-2 xl:px-3 py-1.5 rounded-xl font-mono text-[9px] uppercase tracking-widest text-[#ff8e94] font-bold bg-white/70 hover:bg-white shadow-sm border border-slate-200 active:scale-95 transition-all duration-200 items-center gap-1"
          >
            MAIN PORTAL
            <svg xmlns="http://www.w3.org/2000/svg" width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-external-link"><path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/></svg>
          </a>
          <a
            href="https://mrsaqib242.vercel.app"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden xl:flex px-2 xl:px-3 py-1.5 rounded-xl font-mono text-[9px] uppercase tracking-widest text-emerald-500 font-bold bg-white/70 hover:bg-white shadow-sm border border-slate-200 active:scale-95 transition-all duration-200 items-center gap-1"
          >
            PRICING
            <svg xmlns="http://www.w3.org/2000/svg" width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-external-link"><path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/></svg>
          </a>
        </nav>

        {/* Dynamic Futuristic Clock & Telemetry Status */}
        <div className="flex items-center gap-2 lg:gap-4">
          <div className="hidden lg:flex flex-col text-right font-mono text-[9px] text-slate-500 border-l border-slate-300 pl-4 py-0.5">
            <div>STATUS: <span className="text-[#ff8e94] font-bold">SYSTEMS ONLINE</span></div>
            <div>NODE: <span className="text-slate-800 font-bold">PK-FSD.RUN</span></div>
          </div>

          <div className="flex items-center gap-2 font-mono text-xs neu-inset-sm px-3.5 py-1.5 rounded-xl">
            <ClockBadge className="w-3.5 h-3.5 text-[#ff8e94] animate-pulse" />
            <span className="text-slate-800 font-bold tracking-wider">{systime || '21:01:44'}</span>
            <span className="text-[9px] text-slate-500 font-semibold">PKT</span>
          </div>
        </div>

      </div>
    </header>
  );
}

import { useState } from 'react';
import { motion } from 'motion/react';
import { Globe, RefreshCw, ExternalLink, ShieldCheck, Cpu, Play, FastForward, Activity } from 'lucide-react';
import ScrollTypewriter from './ScrollTypewriter';

export default function LivePreviewEmbed() {
  const [iframeKey, setIframeKey] = useState(0);
  const [isConnected, setIsConnected] = useState(true);
  const [isLoading, setIsLoading] = useState(false);

  const reloadIframe = () => {
    setIframeKey((prev) => prev + 1);
  };

  const connectToGateway = () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsConnected(true);
      setIsLoading(false);
    }, 1200); // Aesthetic delay simulating decryption and secure tunneling
  };

  return (
    <section id="live-preview" className="py-24 px-4 md:px-8 bg-slate-50 relative overflow-hidden border-t border-slate-200">
      <div className="max-w-6xl mx-auto">
        
        {/* Header Block */}
        <div className="mb-12 flex flex-col items-center text-center">
          <div className="inline-flex items-center gap-1.5 px-4 py-1.5 neu-inset-sm rounded-full font-mono text-xs text-slate-600 tracking-wider mb-3">
            <Globe className="w-3.5 h-3.5 text-[#ff8e94]" />
            <span>LIVE INTERACTIVE INSTANCE</span>
          </div>
          <h2 className="font-display text-3xl md:text-5xl font-black tracking-tighter text-slate-800 uppercase">
            LIVE <span className="text-stroke inline-block">PORTFOLIO INSTANCE</span>
          </h2>
          <p className="text-slate-500 font-sans mt-2 max-w-xl text-sm min-h-[2.5rem] md:min-h-[1.5rem]">
            <ScrollTypewriter text="Explore Saqib Visuals' fully deployed production network live. Optimized with on-demand edge-routing to ensure maximum page speed." delay={300} />
          </p>
        </div>

        {/* Browser Sandbox Shell */}
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.98 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="bg-white neu-raised rounded-[2rem] md:rounded-[3rem] p-4 md:p-8 border border-white max-w-5xl mx-auto shadow-2xl relative overflow-hidden"
        >
          {/* Simulated Browser Bar */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pb-4 md:pb-6 border-b border-slate-100">
            {/* Dot indicators and address bar */}
            <div className="flex items-center gap-4 w-full sm:w-auto flex-1">
              <div className="hidden sm:flex gap-1.5 shrink-0">
                <div className="w-3.5 h-3.5 rounded-full bg-[#ff5f56] shadow-sm" />
                <div className="w-3.5 h-3.5 rounded-full bg-[#ffbd2e] shadow-sm" />
                <div className="w-3.5 h-3.5 rounded-full bg-[#27c93f] shadow-sm" />
              </div>
              
              {/* Address bar */}
              <div className="flex-1 max-w-md w-full neu-inset-sm bg-slate-50 px-4 py-2.5 rounded-full flex items-center justify-between gap-3 text-slate-500 text-xs font-mono">
                <div className="flex items-center gap-2 truncate">
                  <ShieldCheck className="w-4 h-4 text-emerald-500 shrink-0" />
                  <span className="truncate select-all text-slate-600 font-bold">https://mrsaqib242.vercel.app</span>
                </div>
                <div className="flex items-center gap-1">
                  <span className="text-[8px] bg-emerald-100 text-emerald-600 px-1.5 py-0.5 rounded-full font-bold">SSL READY</span>
                </div>
              </div>
            </div>

            {/* Actions Bar */}
            <div className="flex items-center gap-2 shrink-0">
              {isConnected && (
                <button
                  onClick={reloadIframe}
                  className="p-3 rounded-2xl neu-btn text-slate-500 hover:text-[#ff8e94] active:scale-95 transition-all flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider"
                  title="Reload live iframe"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Refresh</span>
                </button>
              )}

              <a
                href="https://mrsaqib242.vercel.app"
                target="_blank"
                rel="noreferrer"
                className="p-3 px-5 rounded-2xl neu-btn text-[#ff8e94] hover:text-[#ff8e94]/80 active:scale-95 transition-all flex items-center gap-2 font-mono text-xs font-black uppercase tracking-widest bg-[#ff8e94]/5 border border-[#ff8e94]/15"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>Open Link</span>
              </a>
            </div>
          </div>

          {/* Actual Frame Viewport or Loading Placeholder Gate */}
          <div className="w-full h-[500px] md:h-[650px] rounded-2xl md:rounded-[2rem] border border-slate-100 bg-slate-50 overflow-hidden relative mt-6 shadow-inner flex flex-col items-center justify-center">
            {isConnected ? (
              <iframe
                key={iframeKey}
                src="https://mrsaqib242.vercel.app"
                className="w-full h-full border-0 animate-fade-in"
                title="Saqib Visuals Live Portfolio Webapp"
                loading="lazy"
              />
            ) : (
              <div className="p-8 text-center max-w-lg mx-auto flex flex-col items-center">
                {/* Radial Pulse Effect */}
                <div className="relative mb-8">
                  <div className="absolute inset-0 rounded-full bg-[#ff8e94]/20 animate-ping" style={{ animationDuration: '3s' }} />
                  <div className="w-20 h-20 rounded-full neu-raised flex items-center justify-center bg-white border border-[#ff8e94]/20">
                    <Activity className="w-8 h-8 text-[#ff8e94] animate-pulse" />
                  </div>
                </div>

                <h3 className="font-display text-xl sm:text-2xl font-black text-slate-800 uppercase tracking-tight mb-2">
                  Interactive Edge Sandbox
                </h3>
                
                <p className="font-sans text-xs sm:text-sm text-slate-500 mb-8 leading-relaxed">
                  To achieve lightning-fast <strong>100% Core Web Vital scores</strong>, the live Vercel mirror is kept on standby. Connect now to tunnel directly into Saqib Visuals' fully active environment.
                </p>

                {/* Performance HUD Indicators */}
                <div className="grid grid-cols-3 gap-3 w-full max-w-md mb-8">
                  <div className="bg-white/80 border border-slate-200/50 rounded-xl p-3 shadow-sm">
                    <div className="font-mono text-[9px] text-slate-400 font-bold tracking-wider">FIRST PAINT</div>
                    <div className="font-display text-base font-black text-emerald-500 mt-1">0.18s</div>
                  </div>
                  <div className="bg-white/80 border border-slate-200/50 rounded-xl p-3 shadow-sm">
                    <div className="font-mono text-[9px] text-slate-400 font-bold tracking-wider">SEO SCORE</div>
                    <div className="font-display text-base font-black text-emerald-500 mt-1">100/100</div>
                  </div>
                  <div className="bg-white/80 border border-slate-200/50 rounded-xl p-3 shadow-sm">
                    <div className="font-mono text-[9px] text-slate-400 font-bold tracking-wider">RESPONSE</div>
                    <div className="font-display text-base font-black text-[#ff8e94] mt-1">EDGE CDN</div>
                  </div>
                </div>

                <button
                  onClick={connectToGateway}
                  disabled={isLoading}
                  className="w-full sm:w-auto neu-btn px-8 py-4 rounded-2xl font-mono text-xs font-black uppercase tracking-widest text-[#ff8e94] bg-[#ff8e94]/5 border border-[#ff8e94]/20 hover:bg-[#ff8e94]/10 active:scale-95 disabled:scale-100 disabled:opacity-50 transition-all flex items-center justify-center gap-3"
                >
                  {isLoading ? (
                    <>
                      <FastForward className="w-4 h-4 text-[#ff8e94] animate-spin" />
                      <span>SECURELY DECRYPTING NODE...</span>
                    </>
                  ) : (
                    <>
                      <Play className="w-4 h-4 text-[#ff8e94]" />
                      <span>CONNECT INTERACTIVE SANDBOX</span>
                    </>
                  )}
                </button>
              </div>
            )}
          </div>

          {/* Quick HUD Metrics Footer */}
          <div className="mt-6 pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3 text-slate-400 font-mono text-[9px] font-bold uppercase tracking-widest">
            <div className="flex items-center gap-2">
              <Cpu className="w-4 h-4 text-[#ff8e94]" />
              <span>SERVER GATE: EDGE RENDERED // MULTI-CDN SECURED</span>
            </div>
            <div>
              <span>SPEED INDEX: 100% EXCELLENT (PERFORMANCE OPTIMIZED)</span>
            </div>
          </div>

        </motion.div>

      </div>
    </section>
  );
}

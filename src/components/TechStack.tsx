import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useInView } from 'motion/react';
import { SiHtml5, SiCss, SiJavascript, SiReact, SiVite, SiTailwindcss, SiNextdotjs, SiSupabase, SiVercel, SiNodedotjs, SiExpress, SiTypescript } from 'react-icons/si';
import { Bot, Terminal, Check, Globe, Database, Cpu, Code2, Sparkles, Server, Zap, User } from 'lucide-react';

const CIRCULAR_TECH_STACK = [
  { name: 'React', icon: SiReact, color: 'text-blue-400', bgColor: 'bg-blue-400', glow: 'shadow-lg shadow-blue-400/50' },
  { name: 'Next.js', icon: SiNextdotjs, color: 'text-slate-800', bgColor: 'bg-slate-800', glow: 'shadow-lg shadow-slate-800/50' },
  { name: 'HTML5', icon: SiHtml5, color: 'text-orange-500', bgColor: 'bg-orange-500', glow: 'shadow-lg shadow-orange-500/50' },
  { name: 'JavaScript', icon: SiJavascript, color: 'text-yellow-400', bgColor: 'bg-yellow-400', glow: 'shadow-lg shadow-yellow-400/50' },
  { name: 'CSS3', icon: SiCss, color: 'text-blue-500', bgColor: 'bg-blue-500', glow: 'shadow-lg shadow-blue-500/50' },
  { name: 'Node.js', icon: SiNodedotjs, color: 'text-green-500', bgColor: 'bg-green-500', glow: 'shadow-lg shadow-green-500/50' },
  { name: 'Express', icon: SiExpress, color: 'text-slate-700', bgColor: 'bg-slate-700', glow: 'shadow-lg shadow-slate-700/50' },
  { name: 'TypeScript', icon: SiTypescript, color: 'text-blue-600', bgColor: 'bg-blue-600', glow: 'shadow-lg shadow-blue-600/50' },
  { name: 'Tailwind', icon: SiTailwindcss, color: 'text-cyan-400', bgColor: 'bg-cyan-400', glow: 'shadow-lg shadow-cyan-400/50' },
];

const PHASES = [
  {
    id: 0,
    title: "AI Analysis & Prompt",
    desc: "AI processes: 'Build me an amazing website.'",
    icon: Bot,
    items: [
      { name: "Prompt", icon: Terminal, color: "text-slate-600" },
      { name: "Logic", icon: Cpu, color: "text-emerald-500" },
      { name: "Vision", icon: Sparkles, color: "text-yellow-500" }
    ]
  },
  {
    id: 1,
    title: "Core Foundations",
    desc: "Writing semantic markup, styling, and client-side logic.",
    icon: Code2,
    items: [
      { name: "HTML5", icon: SiHtml5, color: "text-orange-500" },
      { name: "CSS3", icon: SiCss, color: "text-blue-500" },
      { name: "JavaScript", icon: SiJavascript, color: "text-yellow-400" }
    ]
  },
  {
    id: 2,
    title: "Frontend Architecture",
    desc: "Integrating modern UI frameworks and build tools.",
    icon: SiReact,
    items: [
      { name: "React", icon: SiReact, color: "text-blue-400" },
      { name: "Vite", icon: SiVite, color: "text-purple-500" },
      { name: "Tailwind", icon: SiTailwindcss, color: "text-cyan-400" }
    ]
  },
  {
    id: 3,
    title: "Backend & Database",
    desc: "Setting up server-side logic and cloud database.",
    icon: Server,
    items: [
      { name: "Next.js", icon: SiNextdotjs, color: "text-slate-800" },
      { name: "Supabase", icon: SiSupabase, color: "text-emerald-500" },
      { name: "Database", icon: Database, color: "text-indigo-500" }
    ]
  },
  {
    id: 4,
    title: "Production Deployment",
    desc: "Compiling and deploying to global edge network.",
    icon: SiVercel,
    items: [
      { name: "Vercel", icon: SiVercel, color: "text-black" },
      { name: "Edge", icon: Globe, color: "text-blue-500" },
      { name: "Live", icon: Check, color: "text-green-500" }
    ]
  }
];

const CODE_SNIPPETS = [
`// INITIALIZING AI AGENT...
const userIntent = {
  goal: "Build me an amazing website.",
  style: "Modern, Minimalist",
  stack: "Fullstack React"
};

const agent = new AICoder();
await agent.analyzeRequirements(userIntent);
agent.generateArchitecture({
  frontend: "React + Vite",
  styling: "Tailwind CSS",
  backend: "Next.js + Supabase"
});

console.log("System architecture finalized.");
`,
`// COMPILING CORE FOUNDATIONS
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Muhammad Saqib | Portfolio</title>
    <link rel="stylesheet" href="/src/index.css">
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
`,
`// BUILDING FRONTEND ARCHITECTURE
import { motion } from 'motion/react';
import './tailwind.css';

export default function App() {
  return (
    <div className="bg-slate-900 min-h-screen">
      <motion.header 
        initial={{ y: -50 }} 
        animate={{ y: 0 }}
      >
        <h1 className="text-4xl text-white">
          Muhammad Saqib
        </h1>
      </motion.header>
      {/* Modules injected successfully */}
    </div>
  );
}
`,
`// DEPLOYING BACKEND & DATABASE
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_KEY
);

export default async function handler(req, res) {
  // Syncing real-time database nodes
  const { data } = await supabase.from('projects').select('*');
  
  res.status(200).json({ 
    status: 'Database connection established.',
    data 
  });
}
`,
`> Vercel CLI 32.0.0
> Initiating production build...
> Cloning repository...
> Running build command 'npm run build'...
✓ Compiled successfully.
✓ Built React & Next.js nodes.
✓ CSS optimized with Tailwind.

> Routing traffic to global Edge Network...
> Deploying serverless functions...

✓ Production deployment ready!
✓ Domain: https://mrsaqib242.vercel.app

> SYSTEM FULLY ONLINE.`
];

function TypewriterCode({ code, step }: { code: string, step: number }) {
  const [displayed, setDisplayed] = useState('');

  useEffect(() => {
    setDisplayed('');
    let i = 0;
    const interval = setInterval(() => {
      setDisplayed(code.slice(0, i));
      i += 5; // type 5 chars at a time
      if (i > code.length) {
        clearInterval(interval);
        setDisplayed(code);
      }
    }, 20);
    return () => clearInterval(interval);
  }, [code, step]);

  return (
    <>
      {displayed}
      <span className="w-2 h-4 bg-emerald-400 inline-block animate-pulse ml-1 align-middle" />
    </>
  );
}

function ChatSequence({ step }: { step: number }) {
  return (
    <div className="w-full max-w-2xl mx-auto flex flex-col gap-4 px-4 z-10 relative">
      <AnimatePresence>
        {step >= 1 && (
          <motion.div 
            key="user-msg"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="self-end max-w-[85%] md:max-w-[70%] bg-indigo-500 text-white rounded-2xl rounded-tr-sm px-5 py-3 shadow-md"
          >
            <p className="text-sm md:text-base font-sans">Hello AI, build a website in modern style.</p>
            <div className="flex items-center justify-end gap-1.5 mt-2 opacity-80">
              <span className="text-[10px] uppercase tracking-wider font-bold">Saqib</span>
              <User className="w-3 h-3" />
            </div>
          </motion.div>
        )}
        
        {step === 2 && (
          <motion.div 
            key="ai-typing"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="self-start bg-white border border-slate-200 text-slate-500 rounded-2xl rounded-tl-sm px-5 py-4 shadow-sm flex gap-1.5 items-center"
          >
            <span className="w-2 h-2 rounded-full bg-slate-300 animate-[bounce_1.4s_infinite_0s]" />
            <span className="w-2 h-2 rounded-full bg-slate-300 animate-[bounce_1.4s_infinite_0.2s]" />
            <span className="w-2 h-2 rounded-full bg-slate-300 animate-[bounce_1.4s_infinite_0.4s]" />
          </motion.div>
        )}

        {step >= 3 && (
          <motion.div 
            key="ai-response"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="self-start max-w-[85%] md:max-w-[70%] bg-white border border-slate-200 text-slate-800 rounded-2xl rounded-tl-sm p-4 md:p-5 shadow-sm"
          >
            <div className="flex items-center gap-2 mb-3">
              <div className="w-7 h-7 rounded-full bg-indigo-50 flex items-center justify-center">
                <Bot className="w-4 h-4 text-indigo-500" />
              </div>
              <span className="text-[10px] md:text-xs font-bold text-slate-500 uppercase tracking-wider">AI Assistant</span>
            </div>
            <p className="text-sm md:text-base font-sans text-slate-600">
              Yes Saqib, initializing build sequence. Give me 60 seconds.
            </p>
            
            {step >= 4 && (
              <motion.div 
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                className="mt-4 pt-3 border-t border-slate-100 overflow-hidden"
              >
                <div className="flex items-center gap-2 text-indigo-500 text-[10px] md:text-xs font-mono uppercase tracking-widest font-bold">
                  <Cpu className="w-3.5 h-3.5 animate-pulse" />
                  <span>Thinking & Architeturing...</span>
                </div>
              </motion.div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

import ScrollTypewriter from './ScrollTypewriter';

export default function TechStack() {
  const [activeStep, setActiveStep] = useState(-1);
  const [chatStep, setChatStep] = useState(0);
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });

  useEffect(() => {
    if (!isInView) return;
    let timers: ReturnType<typeof setTimeout>[] = [];
    
    // Initial chat sequence
    setChatStep(0);
    timers.push(setTimeout(() => setChatStep(1), 500)); // User message
    timers.push(setTimeout(() => setChatStep(2), 1500)); // AI typing
    timers.push(setTimeout(() => setChatStep(3), 3000)); // AI response
    timers.push(setTimeout(() => setChatStep(4), 4500)); // AI thinking
    
    // Start compiler pipeline after chat
    timers.push(setTimeout(() => {
      setActiveStep(0);
    }, 6500));

    return () => timers.forEach(clearTimeout);
  }, [isInView]);

  useEffect(() => {
    if (activeStep >= 0 && activeStep < PHASES.length - 1) {
      const interval = setInterval(() => {
        setActiveStep((prev) => prev + 1);
      }, 6000); // 6 seconds per phase
      return () => clearInterval(interval);
    }
  }, [activeStep]);

  const currentPhase = activeStep >= 0 ? PHASES[activeStep] : PHASES[0];

  return (
    <section ref={containerRef} className="py-20 px-4 md:px-8 bg-slate-50 relative overflow-hidden">
      <style>{`
        @keyframes shootToCenter {
          0% { transform: translateX(var(--orbit-radius)) scale(0.5); opacity: 0; }
          15% { opacity: 1; scale: 1; }
          85% { opacity: 1; scale: 1.5; }
          100% { transform: translateX(45px) scale(0.5); opacity: 0; }
        }
        .particle-anim {
          animation: shootToCenter 2s ease-in infinite;
        }
      `}</style>
      <div className="max-w-6xl mx-auto space-y-32">        {/* Orbital Synergy Engine */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col items-center"
        >
          <div className="mb-12 flex flex-col items-center text-center">
            <div className="inline-flex items-center gap-1.5 px-4 py-1.5 neu-inset-sm rounded-full font-mono text-xs text-slate-600 tracking-wider mb-3">
              <Zap className="w-3.5 h-3.5 text-[#ff8e94]" />
              <span>SYNERGY ENGINE</span>
            </div>
            <h2 className="font-display text-3xl md:text-5xl font-black tracking-tighter text-slate-800 uppercase">
              CORE <span className="text-stroke inline-block">CONVERGENCE</span>
            </h2>
            <p className="text-slate-500 font-sans mt-2 max-w-xl text-sm min-h-[2.5rem] md:min-h-[1.5rem]">
              <ScrollTypewriter text="Watch as these individual technologies compile together into complex, production-ready project architectures." delay={400} />
            </p>
          </div>

          <div className="relative w-full h-[380px] md:h-[600px] flex items-center justify-center [--orbit-radius:140px] md:[--orbit-radius:240px]">
            {/* Orbital Rings Background */}
            <div className="absolute w-[calc(var(--orbit-radius)*2)] h-[calc(var(--orbit-radius)*2)] rounded-full border-2 border-dashed border-slate-200 animate-[spin_60s_linear_infinite]" />
            <div className="absolute w-[calc(var(--orbit-radius)*1.4)] h-[calc(var(--orbit-radius)*1.4)] rounded-full border border-slate-200/60 animate-[spin_40s_linear_infinite_reverse]" />

            {/* Central Project Node */}
            <motion.div 
              className="absolute z-30 w-28 h-28 md:w-40 md:h-40 rounded-full neu-inset-sm flex flex-col items-center justify-center bg-white border-4 border-[#ff8e94] shadow-[0_0_50px_rgba(255,142,148,0.4)]"
              animate={{ 
                scale: [1, 1.05, 1], 
                boxShadow: [
                  "0 0 40px rgba(255,142,148,0.3)", 
                  "0 0 80px rgba(255,142,148,0.6)", 
                  "0 0 40px rgba(255,142,148,0.3)"
                ] 
              }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            >
              <Code2 className="w-8 h-8 md:w-12 md:h-12 text-[#ff8e94] mb-1 md:mb-2" />
              <span className="font-mono text-[9px] md:text-xs font-black text-slate-800 text-center leading-tight tracking-widest uppercase">
                COMPILING<br/>PROJECT
              </span>
            </motion.div>

            {/* Orbiting Nodes and Particles */}
            {CIRCULAR_TECH_STACK.map((tech, i) => {
              const angle = (i * 360) / CIRCULAR_TECH_STACK.length;
              return (
                <div 
                  key={tech.name}
                  className="absolute top-1/2 left-1/2 w-0 h-0 flex items-center justify-center z-20"
                  style={{ transform: `rotate(${angle}deg)` }}
                >
                  {/* The Particle shooting to center */}
                  <div
                    className={`absolute w-1.5 h-1.5 md:w-2 md:h-2 rounded-full ${tech.bgColor} particle-anim`}
                    style={{ 
                      animationDelay: `${i * 0.25}s`,
                      boxShadow: '0 0 10px currentColor'
                    }}
                  />

                  {/* The Tech Icon Node */}
                  <div 
                    className="absolute flex flex-col items-center justify-center w-12 h-12 md:w-20 md:h-20"
                    style={{ transform: `translateX(var(--orbit-radius)) rotate(-${angle}deg)` }}
                  >
                    <motion.div
                      className="w-full h-full bg-white neu-raised rounded-[1rem] md:rounded-[1.25rem] border border-white flex items-center justify-center relative group"
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ duration: 0.8, delay: i * 0.1, type: "spring" }}
                    >
                      {/* Pulse effect behind icon */}
                      <motion.div 
                        className={`absolute inset-0 rounded-[1rem] md:rounded-[1.25rem] ${tech.glow} opacity-0`}
                        animate={{ opacity: [0, 0.6, 0] }}
                        transition={{ duration: 2, repeat: Infinity, delay: i * 0.2 }}
                      />
                      
                      <tech.icon {...{ className: `w-5 h-5 md:w-10 md:h-10 ${tech.color} relative z-10 group-hover:scale-110 transition-transform` } as any} />
                      
                      {/* Desktop hover label */}
                      <span className="hidden md:block absolute -bottom-8 font-mono text-[9px] font-bold text-slate-500 uppercase tracking-widest bg-white/90 px-2 py-0.5 rounded-full border border-slate-200 whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                        {tech.name}
                      </span>
                    </motion.div>
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>

        {/* AI Project Compiler Pipeline with Chat Trigger */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="pt-10"
        >
          
          {/* Top Chat Sequence */}
          <ChatSequence step={chatStep} />

          {/* Linking Line connecting Chat to Pipeline */}
          <div className="flex flex-col items-center justify-center h-20 -mt-2 relative z-0">
             <motion.div 
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: chatStep >= 4 ? '100%' : 0, opacity: chatStep >= 4 ? 1 : 0 }}
                className="w-0.5 bg-gradient-to-b from-indigo-200 to-indigo-500 origin-top"
             />
          </div>

          <div className="mb-12 flex flex-col items-center text-center">
            <div className="inline-flex items-center gap-1.5 px-4 py-1.5 neu-inset-sm rounded-full font-mono text-xs text-indigo-600 tracking-wider mb-3 bg-indigo-50/50">
              <Sparkles className="w-3.5 h-3.5 text-indigo-500" />
              <span>AI PROJECT COMPILER</span>
            </div>
            <h2 className="font-display text-3xl md:text-5xl font-black tracking-tighter text-slate-800 uppercase">
              THE <span className="text-stroke inline-block">BUILD PIPELINE</span>
            </h2>
            <p className="text-slate-500 font-sans mt-2 max-w-xl text-sm min-h-[1.5rem]">
              <ScrollTypewriter text="Watch the automated process of turning an AI prompt into a fully deployed modern web application." delay={400} />
            </p>
          </div>

          <div className={`bg-white neu-raised rounded-[2rem] md:rounded-[3rem] p-4 md:p-12 relative border border-white transition-all duration-700 ${activeStep === -1 ? 'opacity-50 blur-sm pointer-events-none' : 'opacity-100 blur-0'}`}>
            
            {/* Progress Tracker */}
            <div className="flex justify-between items-center mb-12 relative">
               <div className="absolute top-1/2 left-0 w-full h-1 bg-slate-100 -translate-y-1/2 z-0" />
               <motion.div 
                 className="absolute top-1/2 left-0 h-1 bg-[#ff8e94] -translate-y-1/2 z-0 transition-all duration-500 ease-out" 
                 style={{ width: `${(Math.max(0, activeStep) / (PHASES.length - 1)) * 100}%` }}
               />
               
               {PHASES.map((phase, idx) => (
                 <div key={phase.id} className="relative z-10 flex flex-col items-center gap-2">
                    <div className={`w-8 h-8 md:w-14 md:h-14 rounded-full flex items-center justify-center transition-all duration-500 border-4 ${
                      idx <= activeStep ? 'bg-[#ff8e94] border-white shadow-lg text-white' : 'bg-slate-100 border-white text-slate-400'
                    }`}>
                       <phase.icon className="w-4 h-4 md:w-6 md:h-6" />
                    </div>
                    <span className={`hidden md:block font-mono text-[9px] font-bold uppercase tracking-widest absolute -bottom-6 w-32 text-center transition-colors ${idx <= activeStep ? 'text-[#ff8e94]' : 'text-slate-400'}`}>
                      {phase.title}
                    </span>
                 </div>
               ))}
            </div>

            {/* Split Screen Visual Arena */}
            <div className="relative h-[650px] md:h-[550px] neu-inset rounded-2xl md:rounded-[2rem] bg-slate-50 overflow-hidden flex flex-col md:flex-row border-4 border-white/50">
              
              {/* Left Side: Code Terminal */}
              <div className="w-full md:w-1/2 h-1/2 md:h-full bg-[#0d1117] p-4 md:p-6 overflow-hidden relative border-b md:border-b-0 md:border-r border-slate-200/20">
                <div className="flex items-center gap-2 mb-4 border-b border-white/10 pb-3">
                  <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-[#ff5f56]"/>
                    <div className="w-3 h-3 rounded-full bg-[#ffbd2e]"/>
                    <div className="w-3 h-3 rounded-full bg-[#27c93f]"/>
                  </div>
                  <div className="ml-4 font-mono text-[10px] text-slate-500 flex items-center gap-2 uppercase font-bold tracking-widest">
                    <Terminal className="w-3.5 h-3.5" />
                    <span>ai-coder-agent.ts</span>
                  </div>
                </div>
                <div className="text-[10px] md:text-xs text-[#a5d6ff] font-mono whitespace-pre-wrap leading-relaxed overflow-hidden">
                   <TypewriterCode code={activeStep >= 0 ? CODE_SNIPPETS[activeStep] : '// WAITING FOR AI INSTRUCTION...'} step={activeStep} />
                </div>
              </div>

              {/* Right Side: Visual Components / Output */}
              <div className="w-full md:w-1/2 h-1/2 md:h-full relative flex items-center justify-center p-4">
                <AnimatePresence mode="wait">
                  {activeStep === PHASES.length - 1 ? (
                    <motion.div
                      key="final-deploy"
                      initial={{ opacity: 0, scale: 0.8, y: 30 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 1.1 }}
                      transition={{ type: "spring", bounce: 0.4 }}
                      className="flex flex-col items-center w-full px-2"
                    >
                      <div className="w-full max-w-sm bg-white neu-raised p-4 md:p-6 rounded-3xl border border-white shadow-2xl relative overflow-hidden group">
                        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-emerald-400 to-cyan-500" />
                        <div className="flex items-center gap-2 border-b border-slate-100 pb-3 mb-4">
                          <div className="bg-slate-100 text-slate-500 font-mono text-[9px] px-3 py-1 rounded-full flex-1 text-center font-bold tracking-widest truncate">
                            https://mrsaqib242.vercel.app
                          </div>
                        </div>
                        
                        <div className="flex flex-col items-center justify-center text-center">
                          <div className="w-full h-32 md:h-48 rounded-xl border border-slate-200 overflow-hidden relative mb-4 bg-slate-100 shadow-inner">
                             {/* Live Preview Iframe */}
                             <iframe 
                               src="https://mrsaqib242.vercel.app" 
                               className="w-full h-full border-0 absolute top-0 left-0"
                               title="Live Website Preview"
                             />
                          </div>
                          <h3 className="font-display text-xl md:text-2xl font-black text-slate-800 uppercase tracking-tighter">
                            PROJECT LIVE
                          </h3>
                          <p className="text-[10px] md:text-xs text-slate-500 font-sans mt-1 leading-relaxed">
                            Deployed to Vercel Edge.
                          </p>
                          
                          <a href="https://mrsaqib242.vercel.app" target="_blank" rel="noreferrer" className="mt-4 neu-inset-sm px-4 py-2 rounded-full font-mono text-[9px] font-bold text-emerald-600 tracking-widest uppercase flex items-center gap-2 hover:bg-emerald-50 transition-colors">
                            <Check className="w-3.5 h-3.5" />
                            <span>View Live Domain</span>
                          </a>
                        </div>
                      </div>
                    </motion.div>
                  ) : (
                    <motion.div
                      key={currentPhase.id}
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -30 }}
                      transition={{ duration: 0.4 }}
                      className="flex flex-col items-center w-full"
                    >
                      <div className="text-center mb-6 md:mb-10">
                        <h3 className="font-display text-xl md:text-3xl font-black text-slate-800 uppercase tracking-tighter mb-1 md:mb-2">
                          {currentPhase.title}
                        </h3>
                        <p className="font-sans text-[10px] md:text-xs text-slate-500 px-2">
                          {currentPhase.desc}
                        </p>
                      </div>

                      <div className="flex items-center justify-center gap-3 md:gap-6 w-full relative">
                        <div className="absolute top-1/2 left-0 w-full h-[2px] bg-slate-200 -translate-y-1/2 z-0" />
                        
                        {currentPhase.items.map((item, i) => (
                          <motion.div 
                            key={item.name}
                            initial={{ opacity: 0, scale: 0, x: -50 }}
                            animate={{ opacity: 1, scale: 1, x: 0 }}
                            transition={{ delay: 0.5 + i * 0.3, type: "spring", bounce: 0.5 }}
                            className="relative z-10 flex flex-col items-center gap-2 md:gap-3 bg-white neu-raised p-3 md:p-5 rounded-xl md:rounded-2xl border border-white shadow-md"
                          >
                            <item.icon className={`w-6 h-6 md:w-10 md:h-10 ${item.color}`} />
                            <span className="font-mono text-[8px] md:text-[9px] font-bold uppercase text-slate-600 tracking-widest text-center">
                              {item.name}
                            </span>
                          </motion.div>
                        ))}
                      </div>

                      <motion.div 
                        className="mt-8 inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-200/50 text-slate-600 font-mono text-[9px] font-bold tracking-widest uppercase"
                        animate={{ opacity: [0.5, 1, 0.5] }}
                        transition={{ duration: 1.5, repeat: Infinity }}
                      >
                        <div className="w-1.5 h-1.5 rounded-full bg-[#ff8e94] animate-pulse" />
                        <span>Compiling Module...</span>
                      </motion.div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}

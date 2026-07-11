import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import ScrollTypewriter from './ScrollTypewriter';
import { 
  Code, 
  Flame, 
  Globe, 
  Database, 
  GitBranch, 
  Layers, 
  Laptop, 
  Server, 
  Sparkles, 
  ArrowRight, 
  CheckCircle2, 
  Bookmark, 
  ChevronRight, 
  ExternalLink 
} from 'lucide-react';

interface RoadmapStep {
  number: number;
  title: string;
  subtitle: string;
  description: string;
  glowColor: string; // Tailwind glow/border/text custom classes
  accentBg: string;
  icon: React.ComponentType<{ className?: string }>;
  learningResources: string[];
  checkpoint: string;
  customWireframe: React.ReactNode;
}

export default function Roadmap() {
  const [activeStep, setActiveStep] = useState<number>(1);
  const [completedSteps, setCompletedSteps] = useState<number[]>([1, 2]);

  const toggleStepCompleted = (stepNumber: number, e: React.MouseEvent) => {
    e.stopPropagation();
    setCompletedSteps(prev => 
      prev.includes(stepNumber) 
        ? prev.filter(n => n !== stepNumber) 
        : [...prev, stepNumber]
    );
  };

  const steps: RoadmapStep[] = [
    {
      number: 1,
      title: "HTML5 Core Architecture",
      subtitle: "Learn page structure & semantic markup",
      description: "The structural backbone of the web. Master semantic tags, accessibility practices (ARIA), SEO guidelines, and DOM trees.",
      glowColor: "text-[#ff8e94] border-[#ff8e94] shadow-[#ff8e94]/20",
      accentBg: "bg-[#ff8e94]",
      icon: Code,
      learningResources: ["MDN Semantic HTML guide", "HTML Living Standard spec", "W3C Accessibility audits"],
      checkpoint: "Build a semantic mock newspaper article page layout with perfect accessibility tags.",
      customWireframe: (
        <div className="w-full h-24 rounded-xl border border-slate-200/80 bg-white/40 p-3 flex flex-col gap-1.5 font-mono text-[9px] text-slate-400">
          <div className="flex justify-between items-center border-b border-slate-200 pb-1.5 mb-1 text-slate-500 font-bold">
            <span>&lt;header&gt;</span>
            <span className="text-[8px] bg-[#ff8e94]/10 text-[#ff8e94] px-1 rounded">SEO</span>
          </div>
          <div className="flex gap-2 flex-1">
            <div className="flex-1 border border-dashed border-slate-300 rounded p-1">&lt;main&gt;</div>
            <div className="w-12 border border-dashed border-slate-300 rounded p-1">&lt;aside&gt;</div>
          </div>
          <div className="border-t border-slate-200 pt-1 text-[8px]">&lt;footer&gt;</div>
        </div>
      )
    },
    {
      number: 2,
      title: "Modern CSS3 & Tailwind",
      subtitle: "Style layouts, responsive systems & motion",
      description: "Breathe life into pure structure. Master Grid, Flexbox, Tailwind, responsive design, custom variables, and fluid transitions.",
      glowColor: "text-blue-500 border-blue-500 shadow-blue-500/20",
      accentBg: "bg-blue-500",
      icon: Layers,
      learningResources: ["TailwindCSS Core Docs", "CSS Grid Garden simulator", "Keyframe layout dynamics"],
      checkpoint: "Implement a 3D responsive product showcase card using Grid and dynamic hardware hover classes.",
      customWireframe: (
        <div className="w-full h-24 rounded-xl border border-slate-200/80 bg-white/40 p-2.5 grid grid-cols-12 gap-1.5 font-mono text-[8px]">
          <div className="col-span-12 h-4 bg-blue-100 border border-blue-200 rounded flex items-center px-1 text-blue-600">flex w-full</div>
          <div className="col-span-4 h-12 bg-blue-50 border border-blue-100 rounded flex items-center justify-center text-blue-500">grid col-4</div>
          <div className="col-span-8 h-12 bg-blue-50 border border-blue-100 rounded flex items-center justify-center text-blue-500">grid col-8</div>
        </div>
      )
    },
    {
      number: 3,
      title: "Advanced JavaScript ESNext",
      subtitle: "Add interactive logic & asynchronous loops",
      description: "Unchain reactive programming. Master Closures, Promises, Async/Await, ES Modules, Event Loop, and basic functional paradigms.",
      glowColor: "text-amber-500 border-amber-500 shadow-amber-500/20",
      accentBg: "bg-amber-500",
      icon: Flame,
      learningResources: ["You Don't Know JS series", "Javascript.info deep guide", "Asynchronous microtasks spec"],
      checkpoint: "Write a high-frequency custom event bus emitter with strict memory cleanup rules.",
      customWireframe: (
        <div className="w-full h-24 rounded-xl border border-slate-200/80 bg-white/40 p-3 flex flex-col justify-between font-mono text-[9px] text-amber-600">
          <div className="flex justify-between text-[8px] text-slate-400">
            <span>Async API</span>
            <span className="text-amber-500">100ms delay</span>
          </div>
          <div className="text-center font-bold text-xs py-1 select-none">
            {`{ const res = await fetch() }`}
          </div>
          <div className="flex gap-1 justify-center items-center">
            <span className="h-1 w-1 bg-amber-500 rounded-full animate-ping" />
            <span className="text-[7px] text-slate-400">RESOLVING PROMISE...</span>
          </div>
        </div>
      )
    },
    {
      number: 4,
      title: "React & State Engines",
      subtitle: "Build modern component-based single-page apps",
      description: "Manage complex client interfaces. Learn components lifecycle, dynamic hooks (useState, useEffect, useMemo), and state stores.",
      glowColor: "text-cyan-500 border-cyan-500 shadow-cyan-500/20",
      accentBg: "bg-cyan-500",
      icon: Laptop,
      learningResources: ["Official React 19 docs", "React Server Components overview", "State management deep-dives"],
      checkpoint: "Build a highly responsive nested hierarchy folder tree with lazy content hydration.",
      customWireframe: (
        <div className="w-full h-24 rounded-xl border border-slate-200/80 bg-white/40 p-3 flex flex-col justify-between font-mono text-[9px]">
          <div className="flex items-center gap-1 text-cyan-600">
            <span className="w-2 h-2 rounded-full border border-cyan-500 bg-cyan-100 flex items-center justify-center text-[6px]">R</span>
            <span className="font-bold">AppProvider</span>
          </div>
          <div className="flex justify-center">
            <div className="border border-cyan-300 px-2 py-0.5 rounded bg-cyan-50/50 text-[8px] text-cyan-700">
              Virtual DOM Node
            </div>
          </div>
          <div className="flex justify-between text-[7px] text-slate-400">
            <span>Render Cycle: 2.1ms</span>
            <span className="text-cyan-500">State Synced</span>
          </div>
        </div>
      )
    },
    {
      number: 5,
      title: "Node.js & Backend Servers",
      subtitle: "Deploy server-side APIs & routers",
      description: "Bridge the gap to server logic. Master Express, server routing, middleware interceptors, CORS protocols, and API scaling pipelines.",
      glowColor: "text-emerald-500 border-emerald-500 shadow-emerald-500/20",
      accentBg: "bg-emerald-500",
      icon: Server,
      learningResources: ["Node.js Best Practices", "Express JS documentation", "RESTful API design handbook"],
      checkpoint: "Spin up a full production-ready server supporting stream pipes and rate-limiting rules.",
      customWireframe: (
        <div className="w-full h-24 rounded-xl border border-slate-200/80 bg-white/40 p-3 flex flex-col justify-between font-mono text-[9px] text-emerald-600">
          <div className="flex justify-between text-slate-400 text-[8px]">
            <span>NODE_ENV=production</span>
            <span className="text-emerald-500">Port 3000</span>
          </div>
          <div className="bg-slate-800 text-slate-200 p-1.5 rounded text-[8px] select-none leading-none">
            app.use(express.json());
          </div>
          <div className="text-[8px] text-slate-400">⚡ API Root Response: 200 OK</div>
        </div>
      )
    },
    {
      number: 6,
      title: "Data Architecture & Storage",
      subtitle: "Learn cloud persistence, querying & structures",
      description: "Construct persistent states. Master Firebase Firestore, SQL schemas, Drizzle ORM queries, real-time sync systems, and security rules.",
      glowColor: "text-indigo-500 border-indigo-500 shadow-indigo-500/20",
      accentBg: "bg-indigo-500",
      icon: Database,
      learningResources: ["Firestore Security Handbooks", "Relational Database principles", "IndexedDB browser caching"],
      checkpoint: "Draft a nested user profile database model with strict security rule authorizations.",
      customWireframe: (
        <div className="w-full h-24 rounded-xl border border-slate-200/80 bg-white/40 p-3 flex flex-col justify-between font-mono text-[9px]">
          <div className="flex justify-between text-[8px] text-slate-400">
            <span>NoSQL Engine</span>
            <span className="text-indigo-500">Index Active</span>
          </div>
          <div className="flex gap-2 items-center">
            <Database className="w-5 h-5 text-indigo-500" />
            <div className="flex-1">
              <div className="h-1 w-full bg-indigo-100 rounded" />
              <div className="h-1 w-2/3 bg-indigo-100 rounded mt-1" />
            </div>
          </div>
          <div className="text-[8px] text-indigo-600 font-bold">SELECT * FROM users;</div>
        </div>
      )
    },
    {
      number: 7,
      title: "Git, GitHub & Workflows",
      subtitle: "Version control & multi-developer pipelines",
      description: "Scale collaborative productivity. Master branch forks, PR reviews, merge conflict resolutions, interactive rebases, and workspace commits.",
      glowColor: "text-violet-500 border-violet-500 shadow-violet-500/20",
      accentBg: "bg-violet-500",
      icon: GitBranch,
      learningResources: ["Pro Git official handbook", "GitHub team collaboration guide", "Git merge strategies manual"],
      checkpoint: "Successfully perform an interactive commit history rebase while squashing multi-feature drafts.",
      customWireframe: (
        <div className="w-full h-24 rounded-xl border border-slate-200/80 bg-white/40 p-3 flex flex-col justify-between font-mono text-[9px] text-violet-600">
          <div className="flex justify-between text-[8px] text-slate-400">
            <span>Branch: dev-01</span>
            <span className="text-violet-500">PR #124</span>
          </div>
          <div className="flex items-center gap-1 text-[8px] border border-violet-100 bg-violet-50/30 p-1 rounded">
            <span className="h-1.5 w-1.5 rounded-full bg-violet-500 animate-pulse" />
            <span>git merge --squash feature-alpha</span>
          </div>
          <div className="text-[8px] text-slate-400 text-right">3 conflicts resolved</div>
        </div>
      )
    },
    {
      number: 8,
      title: "Cloud Infrastructure & CI/CD",
      subtitle: "Automate builds & serve production apps",
      description: "Launch models to millions. Understand Docker containers, GCP Cloud Run configs, secure build registries, and automated GitHub actions.",
      glowColor: "text-pink-500 border-pink-500 shadow-pink-500/20",
      accentBg: "bg-pink-500",
      icon: Globe,
      learningResources: ["Docker basic fundamentals", "GCP Serverless guides", "Continuous Integration pipelines"],
      checkpoint: "Configure a multi-stage YAML file script to build static bundles and auto-launch to secure CDN.",
      customWireframe: (
        <div className="w-full h-24 rounded-xl border border-slate-200/80 bg-white/40 p-3 flex flex-col justify-between font-mono text-[9px] text-pink-600">
          <div className="flex justify-between text-slate-400 text-[8px]">
            <span>Build Pipeline</span>
            <span className="text-pink-500">Cloud Ready</span>
          </div>
          <div className="flex items-center gap-1.5 justify-center py-1">
            <Globe className="w-4 h-4 text-pink-500 animate-spin" />
            <span className="font-bold text-[10px]">https://...run.app</span>
          </div>
          <div className="text-[8px] text-slate-400">📦 Build size: 142KB optimized</div>
        </div>
      )
    },
    {
      number: 9,
      title: "Real-World Projects & Labs",
      subtitle: "Build modern full-stack web architectures",
      description: "Synthesize everything. Build real-time apps, dynamic telemetry charts, visual dashboards, and advanced interactive Soft UI platforms.",
      glowColor: "text-rose-500 border-rose-500 shadow-rose-500/20",
      accentBg: "bg-rose-500",
      icon: Laptop,
      learningResources: ["High-Fidelity UI styling tips", "Fullstack state patterns guide", "Portfolio crafting blueprints"],
      checkpoint: "Synthesize complete modules (Auth, Server, Database, Responsive UI) into a live creative hub.",
      customWireframe: (
        <div className="w-full h-24 rounded-xl border border-slate-200/80 bg-white/40 p-3 flex flex-col justify-between font-mono text-[9px]">
          <div className="flex justify-between text-[8px] text-slate-400">
            <span>Portfolio v4.0</span>
            <span className="text-rose-500">Live</span>
          </div>
          <div className="flex gap-1 justify-center py-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            <span className="h-1.5 w-1.5 rounded-full bg-blue-500" />
            <span className="h-1.5 w-1.5 rounded-full bg-[#ff8e94]" />
            <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
          </div>
          <div className="text-[7px] text-center text-slate-400">PROD-VERIFIED: FULLY DEPLOYED</div>
        </div>
      )
    }
  ];

  const currentStepData = steps.find(s => s.number === activeStep) || steps[0];

  return (
    <section id="roadmap" className="py-24 px-4 md:px-8 relative grid-lines border-t border-slate-200 bg-slate-50/50 overflow-hidden">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-7xl mx-auto w-full"
      >
        
        {/* Section Title */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 max-w-max px-4 py-1.5 rounded-full neu-inset-sm mb-4 bg-white/80">
            <Sparkles className="w-4 h-4 text-[#ff8e94]" />
            <span className="font-mono text-[10px] uppercase tracking-widest text-slate-500 font-black">
              2026 Developer Blueprint
            </span>
          </div>
          <h2 className="font-display text-3xl md:text-5xl font-black text-slate-800 tracking-tight uppercase leading-none">
            Full-Stack Developer <span className="text-[#ff8e94]">Roadmap</span>
          </h2>
          <p className="text-slate-500 font-sans text-xs md:text-sm mt-3 leading-relaxed min-h-[1.5rem]">
            <ScrollTypewriter text="Click on any milestone to reveal specialized curriculum maps, interactive checkpoints, and curated blueprints." delay={300} speed={25} />
          </p>
        </div>

        {/* Core Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          
          {/* Timeline Nodes Grid (Left Column - Spans 7 cols) */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col justify-between"
          >
            <div className="neu-raised p-6 md:p-8 rounded-[32px] bg-white/80 backdrop-blur-sm relative overflow-hidden flex flex-col h-full justify-between">
              
              <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-6">
                <span className="font-mono text-[10px] text-slate-400 font-bold uppercase tracking-widest">
                  LEARNING_MILESTONES // PIPELINE
                </span>
                <span className="font-mono text-[9px] text-[#ff8e94] font-bold tracking-widest bg-[#ff8e94]/5 py-0.5 px-2 rounded-full">
                  {completedSteps.length} / {steps.length} STAGES COMPLETED
                </span>
              </div>

              {/* List of Milestones */}
              <div className="space-y-4 max-h-[560px] overflow-y-auto pr-2 custom-scrollbar">
                {steps.map((step) => {
                  const isActive = activeStep === step.number;
                  const isCompleted = completedSteps.includes(step.number);
                  const Icon = step.icon;

                  return (
                    <div
                      key={step.number}
                      onClick={() => setActiveStep(step.number)}
                      className={`group w-full text-left p-4 rounded-[24px] transition-all duration-300 flex items-center gap-4 cursor-pointer outline-none ${
                        isActive 
                          ? 'neu-flat bg-white scale-[1.01] border-l-4 border-l-[#ff8e94]' 
                          : 'hover:bg-slate-50 border-l-4 border-l-transparent'
                      }`}
                    >
                      {/* Left Numbered / Circle Badge */}
                      <div className="relative flex-shrink-0">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center font-display text-sm font-black transition-all duration-300 ${
                          isActive 
                            ? 'bg-[#ff8e94] text-white shadow-lg shadow-[#ff8e94]/30' 
                            : isCompleted 
                              ? 'bg-emerald-100 text-emerald-600 border border-emerald-200'
                              : 'bg-slate-100 text-slate-400 border border-slate-200 group-hover:scale-105'
                        }`}>
                          {step.number}
                        </div>
                        {isCompleted && (
                          <div className="absolute -top-1 -right-1 bg-emerald-500 rounded-full p-0.5 border border-white text-white">
                            <CheckCircle2 className="w-2.5 h-2.5" />
                          </div>
                        )}
                      </div>

                      {/* Content details */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <span className={`font-display text-sm font-black uppercase tracking-tight ${
                            isActive ? 'text-slate-800' : 'text-slate-700'
                          }`}>
                            {step.title}
                          </span>
                          {/* Tech icon */}
                          <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-[#ff8e94]' : 'text-slate-400'}`} />
                        </div>
                        <div className="font-sans text-[11px] text-slate-400 mt-0.5 truncate">
                          {step.subtitle}
                        </div>
                      </div>

                      {/* Right actions */}
                      <div className="flex items-center gap-2">
                        <button
                          onClick={(e) => toggleStepCompleted(step.number, e)}
                          className={`p-2 rounded-xl border transition-all duration-200 ${
                            isCompleted 
                              ? 'bg-emerald-50 text-emerald-500 border-emerald-200 hover:bg-emerald-100' 
                              : 'bg-white text-slate-400 border-slate-200 hover:bg-slate-50 hover:text-slate-600'
                          }`}
                          title={isCompleted ? "Mark incomplete" : "Mark stage completed"}
                        >
                          <CheckCircle2 className="w-4 h-4" />
                        </button>
                        <ChevronRight className={`w-4 h-4 transition-transform duration-300 ${
                          isActive ? 'text-[#ff8e94] translate-x-0.5' : 'text-slate-300 group-hover:text-slate-500'
                        }`} />
                      </div>

                    </div>
                  );
                })}
              </div>

            </div>
          </motion.div>

          {/* Interactive Lab Details Panel (Right Column - Spans 5 cols) */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex flex-col justify-between"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={activeStep}
                initial={{ opacity: 0, x: 15 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -15 }}
                transition={{ duration: 0.2 }}
                className="neu-raised p-6 md:p-8 rounded-[32px] bg-white flex flex-col justify-between h-full relative overflow-hidden"
              >
                {/* Visual glowing ring indicator */}
                <div className={`absolute top-0 right-0 w-32 h-32 rounded-full blur-3xl opacity-10 pointer-events-none ${currentStepData.accentBg}`} />

                <div>
                  {/* Step Banner */}
                  <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-6">
                    <div className="flex items-center gap-3">
                      <div className={`p-2.5 rounded-2xl text-white ${currentStepData.accentBg}`}>
                        <currentStepData.icon className="w-5 h-5" />
                      </div>
                      <div>
                        <span className="font-mono text-[9px] text-slate-400 font-bold uppercase tracking-widest block">
                          MILESTONE // STAGE_0{currentStepData.number}
                        </span>
                        <span className="font-display text-sm font-black text-slate-800 uppercase tracking-tight">
                          Active Lab Module
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className={`h-2.5 w-2.5 rounded-full ${completedSteps.includes(currentStepData.number) ? 'bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.4)]' : 'bg-slate-300 animate-pulse'}`} />
                      <span className="font-mono text-[9px] text-slate-400 uppercase font-black tracking-widest">
                        {completedSteps.includes(currentStepData.number) ? 'Verified' : 'Incomplete'}
                      </span>
                    </div>
                  </div>

                  {/* Wireframe Showcase */}
                  <div className="mb-6">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-mono text-[9px] text-slate-400 font-bold uppercase tracking-widest">
                        MODULE_VISUAL_ARCHITECTURE
                      </span>
                      <span className="font-mono text-[8px] text-[#ff8e94] font-bold">2026 STANDARD</span>
                    </div>
                    {currentStepData.customWireframe}
                  </div>

                  {/* Title & Description */}
                  <div className="space-y-3 mb-6">
                    <h3 className="font-display text-xl font-black text-slate-800 uppercase tracking-tight leading-none">
                      {currentStepData.title}
                    </h3>
                    <p className="font-sans text-xs text-slate-500 leading-relaxed">
                      {currentStepData.description}
                    </p>
                  </div>

                  {/* Knowledge checkpoint */}
                  <div className="bg-[#f8fafc] border border-slate-100 rounded-2xl p-4 mb-6">
                    <div className="flex items-center gap-2 text-[10px] font-mono text-slate-500 uppercase font-bold mb-2">
                      <Bookmark className="w-3.5 h-3.5 text-[#ff8e94]" />
                      <span>Curriculum Checkpoint</span>
                    </div>
                    <p className="font-sans text-xs text-slate-700 italic leading-relaxed">
                      "{currentStepData.checkpoint}"
                    </p>
                  </div>

                  {/* Curated materials */}
                  <div>
                    <span className="font-mono text-[9px] text-slate-400 font-bold uppercase tracking-widest block mb-2.5">
                      CURATED_BLUEPRINTS
                    </span>
                    <div className="space-y-2">
                      {currentStepData.learningResources.map((res, i) => (
                        <div 
                          key={i} 
                          className="flex items-center justify-between p-2.5 rounded-xl border border-slate-100 bg-slate-50/50 hover:bg-slate-50 transition-colors text-xs font-sans text-slate-600"
                        >
                          <span className="truncate pr-4">{res}</span>
                          <ExternalLink className="w-3 h-3 text-slate-400" />
                        </div>
                      ))}
                    </div>
                  </div>

                </div>

                {/* Confirm complete action button */}
                <div className="mt-8 pt-4 border-t border-slate-100">
                  <button
                    onClick={(e) => toggleStepCompleted(currentStepData.number, e)}
                    className={`w-full py-3.5 rounded-xl text-xs font-mono font-black uppercase tracking-widest flex items-center justify-center gap-2 transition-all duration-300 outline-none ${
                      completedSteps.includes(currentStepData.number)
                        ? 'bg-emerald-50 text-emerald-600 border border-emerald-200 hover:bg-emerald-100/80'
                        : 'bg-slate-800 text-white hover:bg-slate-900 shadow-md shadow-slate-900/15'
                    }`}
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>
                      {completedSteps.includes(currentStepData.number) 
                        ? 'Milestone Completed ✓' 
                        : 'Mark Milestone Complete'
                      }
                    </span>
                  </button>
                </div>

              </motion.div>
            </AnimatePresence>
          </motion.div>

        </div>

        {/* Motivating bottom banner */}
        <div className="mt-12 p-6 rounded-[28px] neu-raised bg-white/70 backdrop-blur-sm border border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div className="flex items-center gap-3">
            <span className="text-2xl">🚀</span>
            <div>
              <div className="font-display text-sm font-black text-slate-800 uppercase tracking-tight">Consistent progression is key</div>
              <div className="font-sans text-xs text-slate-500">Real projects. Iterative builds. Ship and repeat. You've got this!</div>
            </div>
          </div>
          <button 
            onClick={() => {
              document.getElementById('chat')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="neu-btn py-3 px-5 rounded-xl text-[10px] font-mono font-bold tracking-widest text-slate-700 uppercase"
          >
            DISCUSS PROJECT ROUTEMAP
          </button>
        </div>

      </motion.div>
    </section>
  );
}

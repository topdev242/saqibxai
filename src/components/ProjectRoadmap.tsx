import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Calendar, 
  Layers, 
  Sparkles, 
  CheckCircle2, 
  Compass, 
  Cpu, 
  Code2, 
  Video, 
  FileText, 
  Zap, 
  ArrowRight,
  Bookmark,
  Smartphone,
  Server,
  CloudLightning,
  GitBranch,
  Search
} from 'lucide-react';
import ScrollTypewriter from './ScrollTypewriter';

interface ProjectMilestone {
  id: string;
  phase: string;
  title: string;
  period: string;
  status: 'completed' | 'in-progress' | 'planned';
  shortDesc: string;
  detailedDesc: string;
  icon: React.ComponentType<{ className?: string }>;
  accentColor: string; // Hex or Tailwind color
  badgeBg: string;
  borderGlow: string;
  technologies: string[];
  keyFeatures: string[];
}

export default function ProjectRoadmap() {
  const [selectedMilestone, setSelectedMilestone] = useState<string>('phase-2');
  const [filter, setFilter] = useState<'all' | 'completed' | 'ongoing'>('all');

  const milestones: ProjectMilestone[] = [
    {
      id: 'phase-1',
      phase: 'Phase 01',
      title: 'Digital Identity Inception',
      period: 'Q1 2025',
      status: 'completed',
      shortDesc: 'Establishing core layouts, identity structures, and high-contrast typography.',
      detailedDesc: 'The foundation layer of Muhammad Saqib’s creative platform. We structured a blazing-fast SPA using Next.js/React with streamlined build processes. Implemented a responsive multi-grid framework to act as the viewport container for future interactive widgets.',
      icon: Code2,
      accentColor: 'text-[#ff8e94]',
      badgeBg: 'bg-[#ff8e94]/10 text-[#ff8e94]',
      borderGlow: 'hover:shadow-[0_0_15px_rgba(255,142,148,0.25)]',
      technologies: ['React', 'Next.js', 'Tailwind CSS', 'Vite Bundle Engine'],
      keyFeatures: [
        'Responsive Display Grids for fluid desktop/mobile visual delivery',
        'Next-generation layout system utilizing Inter and space-pairing display typography',
        'Highly optimized static asset pipeline serving raw web visuals'
      ]
    },
    {
      id: 'phase-2',
      phase: 'Phase 02',
      title: 'Soft UI Controller & HUD Panel',
      period: 'Q2 2025',
      status: 'completed',
      shortDesc: 'Crafting the neumorphic command control deck with real-time UI toggles.',
      detailedDesc: 'Bespoke design meeting physical architecture. Designed a responsive Neumorphic Control Panel offering instant theme switching (Coral, Graphite, Pacific), active RGB light selectors, custom telemetry nodes, age matrices, and audio click feedbacks. This panel became the signature user-interaction zone of the entire platform.',
      icon: Cpu,
      accentColor: 'text-blue-500',
      badgeBg: 'bg-blue-500/10 text-blue-500',
      borderGlow: 'hover:shadow-[0_0_15px_rgba(59,130,246,0.25)]',
      technologies: ['Tailwind CSS', 'Web Audio API', 'React Hooks State Engine'],
      keyFeatures: [
        'Authentic neumorphic (Soft UI) shadow profiles (neu-raised, neu-inset)',
        'Three distinct visual palettes: Coral Blush, Slate Graphite, and Pacific Wave',
        'Custom telemetry diagnostics tracking active node parameters'
      ]
    },
    {
      id: 'phase-3',
      phase: 'Phase 03',
      title: 'AI Digital Twin Brain Integration',
      period: 'Q3 2025',
      status: 'completed',
      shortDesc: 'Deploying the server-side Gemini AI chatbot with specialized system prompts.',
      detailedDesc: 'Infusing intelligent logic. We configured a highly secure, server-side Next.js API route to proxy and communicate with the Gemini API. Implemented customized prompt engineering parameters focusing on Muhammad Saqib’s specific career accomplishments, and built a sleek terminal-style chat component supporting streaming responses.',
      icon: Sparkles,
      accentColor: 'text-amber-500',
      badgeBg: 'bg-amber-500/10 text-amber-500',
      borderGlow: 'hover:shadow-[0_0_15px_rgba(245,158,11,0.25)]',
      technologies: ['Gemini 2.5 Flash SDK', 'Next.js API Proxies', 'Server-Side Secure Environment'],
      keyFeatures: [
        'Zero client-side API leak architecture hiding internal credentials',
        'Custom interactive terminal wrapper supporting micro-animations',
        'High-fidelity context boundaries highlighting Saqib’s VFX and coding skills'
      ]
    },
    {
      id: 'phase-4',
      phase: 'Phase 04',
      title: 'Creative Art Museum Lightbox',
      period: 'Q4 2025',
      status: 'completed',
      shortDesc: 'Showcasing 34+ high-end photo manipulations, VFX edits, and posters.',
      detailedDesc: 'Unveiling raw creative visual artistry. Developed a modern, high-density museum grid with instant-filtering tabs (CGI, Photo Edits, Posters, Vector). Each item features custom overlays, animated hover transitions, and a responsive media lightbox showing full-screen rendering details.',
      icon: Video,
      accentColor: 'text-emerald-500',
      badgeBg: 'bg-emerald-500/10 text-emerald-500',
      borderGlow: 'hover:shadow-[0_0_15px_rgba(16,185,129,0.25)]',
      technologies: ['Framer Motion', 'Adaptive Media Rendering', 'CSS Backdrop-Filter'],
      keyFeatures: [
        'Smooth gallery filtering with layout-preserving flex shifts',
        'Aesthetic ambient glassmorphic popups for individual image reviews',
        'Optimized viewport lazy loading to sustain perfect Core Web Vitals score'
      ]
    },
    {
      id: 'phase-5',
      phase: 'Phase 05',
      title: 'Authority SEO Hub & Live Embeds',
      period: 'Q1 2026',
      status: 'completed',
      shortDesc: 'Deploying robust JSON-LD schema architectures and live previewing system.',
      detailedDesc: 'Establishing search-engine authority. Authored custom-curated, high-fidelity SEO articles packed with structural semantic markups, custom JSON-LD schemas, detailed robots.txt and sitemap.xml coordinates. Integrated a live cross-site embed panel for testing multi-frame applications.',
      icon: FileText,
      accentColor: 'text-violet-500',
      badgeBg: 'bg-violet-500/10 text-violet-500',
      borderGlow: 'hover:shadow-[0_0_15px_rgba(139,92,246,0.25)]',
      technologies: ['JSON-LD Schemas', 'Canonical Route Indexes', 'Google Search Console Specs'],
      keyFeatures: [
        'Structured local indexing for Gojra, Faisalabad, and Islamabad domains',
        'Optimized sitemaps linking saqibxai.vercel.app and mrsaqib242.vercel.app',
        'Fully integrated canonical tags to resolve identical page ranks'
      ]
    },
    {
      id: 'phase-6',
      phase: 'Phase 06',
      title: 'Autonomous Code Simulator',
      period: 'Q2 2026',
      status: 'in-progress',
      shortDesc: 'Interactive pseudo-linter and source code simulation terminal.',
      detailedDesc: 'An ongoing masterclass in software engineering education. Creating a live, simulated CLI console (AutoCoder) rendering true TypeScript parsing animations, dynamic compiler errors, file-tree traversals, and structural system layouts.',
      icon: Zap,
      accentColor: 'text-cyan-500',
      badgeBg: 'bg-cyan-500/10 text-cyan-500',
      borderGlow: 'hover:shadow-[0_0_15px_rgba(6,182,212,0.25)]',
      technologies: ['Terminal Simulators', 'TypeScript Type stripper', 'XTerm Web Fonts'],
      keyFeatures: [
        'Real-time simulation of linter passes and package installations',
        'Interactive pseudo-compiles demonstrating the actual compilation state',
        'Engaging text layouts using monospace fonts and tech-forward colors'
      ]
    },
    {
      id: 'phase-7',
      phase: 'Phase 07',
      title: 'Web3 Ledger & Live Workspace',
      period: 'Future',
      status: 'planned',
      shortDesc: 'Collaborative live sandbox with real-time sync systems and blockchain indexers.',
      detailedDesc: 'The future landscape of our creative ecosystem. Integrating a decentralized ledger to index Muhammad Saqib’s limited art editions, alongside an authoritative sandbox workspace supporting collaborative neumorphic whiteboards using server-side WebSockets.',
      icon: Compass,
      accentColor: 'text-rose-500',
      badgeBg: 'bg-rose-500/10 text-rose-500',
      borderGlow: 'hover:shadow-[0_0_15px_rgba(244,63,94,0.25)]',
      technologies: ['Web3 Indexers', 'WebSockets Server', 'Real-time Canvas Engine'],
      keyFeatures: [
        'Digital signature logs for creative asset verifications',
        'Multi-user collaborative canvas for instant client feedbacks',
        'High-density server states managing persistent active rooms'
      ]
    }
  ];

  const filteredMilestones = milestones.filter(m => {
    if (filter === 'completed') return m.status === 'completed';
    if (filter === 'ongoing') return m.status === 'in-progress' || m.status === 'planned';
    return true;
  });

  const selectedData = milestones.find(m => m.id === selectedMilestone) || milestones[1];
  const SelectedIcon = selectedData.icon;

  return (
    <section id="project-roadmap" className="py-24 px-4 md:px-8 relative grid-lines border-t border-slate-200 bg-slate-50/50 overflow-hidden">
      <div className="absolute top-0 right-0 w-[40rem] h-[40rem] rounded-full bg-gradient-to-br from-[#ff8e94]/5 via-transparent to-transparent blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[40rem] h-[40rem] rounded-full bg-gradient-to-tr from-blue-500/5 via-transparent to-transparent blur-3xl pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-7xl mx-auto w-full"
      >
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 max-w-max px-4 py-1.5 rounded-full neu-inset-sm mb-4 bg-white/80">
            <Calendar className="w-4 h-4 text-[#ff8e94] animate-pulse" />
            <span className="font-mono text-[10px] uppercase tracking-widest text-slate-500 font-black">
              PROJECT ROADMAP // DEVELOPMENT CYCLE
            </span>
          </div>
          <h2 className="font-display text-3xl md:text-5xl font-black text-slate-800 tracking-tight uppercase leading-none">
            Portfolio <span className="text-blue-500">Milestones</span> & Releases
          </h2>
          <p className="text-slate-500 font-sans text-xs md:text-sm mt-3 leading-relaxed min-h-[1.5rem]">
            <ScrollTypewriter text="Track the evolutionary design history of Muhammad Saqib's high-fidelity neumorphic ecosystem, from early wireframes to future Web3 structures." delay={200} speed={25} />
          </p>
        </div>

        {/* Filter Controls */}
        <div className="flex justify-center mb-12">
          <div className="inline-flex p-1.5 rounded-2xl neu-inset bg-white/80 gap-1.5">
            {[
              { id: 'all', label: 'ALL PHASES' },
              { id: 'completed', label: 'SHIPPED' },
              { id: 'ongoing', label: 'ONGOING & FUTURE' }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setFilter(tab.id as any)}
                className={`py-2 px-4 rounded-xl text-[10px] font-mono font-black tracking-widest transition-all duration-300 outline-none ${
                  filter === tab.id 
                    ? 'neu-raised bg-white text-[#ff8e94]' 
                    : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Vertical Timeline & Interactive Card Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          
          {/* Vertical Timeline (Left Column - Spans 7 cols) */}
          <div className="lg:col-span-7">
            <div className="neu-raised p-6 md:p-8 rounded-[32px] bg-white/80 backdrop-blur-sm relative overflow-hidden h-full">
              <div className="absolute top-0 right-0 w-24 h-24 rounded-full bg-slate-50 blur-xl pointer-events-none" />
              
              <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-8">
                <span className="font-mono text-[10px] text-slate-400 font-bold uppercase tracking-widest">
                  PORTFOLIO_RELEASE_TIMELINE // VERTICAL_HUD
                </span>
                <span className="font-mono text-[9px] text-[#ff8e94] font-bold tracking-widest bg-[#ff8e94]/5 py-0.5 px-2.5 rounded-full">
                  {milestones.filter(m => m.status === 'completed').length} / {milestones.length} SHIPPED
                </span>
              </div>

              {/* Real Vertical Timeline Stream */}
              <div className="relative pl-6 md:pl-8 space-y-8 max-h-[580px] overflow-y-auto pr-2 custom-scrollbar">
                {/* Vertical Central Line */}
                <div className="absolute left-[33px] md:left-[41px] top-2 bottom-6 w-[3px] bg-slate-100 rounded-full" />

                {filteredMilestones.map((milestone, idx) => {
                  const isSelected = selectedMilestone === milestone.id;
                  const MilestoneIcon = milestone.icon;
                  const isCompleted = milestone.status === 'completed';
                  const isInProgress = milestone.status === 'in-progress';

                  return (
                    <motion.div
                      key={milestone.id}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: idx * 0.05 }}
                      onClick={() => setSelectedMilestone(milestone.id)}
                      className={`relative group cursor-pointer outline-none rounded-2xl p-4 transition-all duration-300 flex gap-4 ${
                        isSelected 
                          ? 'neu-flat bg-white scale-[1.01] border-l-4 border-l-blue-500 shadow-md' 
                          : 'hover:bg-slate-50/50 border-l-4 border-l-transparent'
                      }`}
                    >
                      {/* Interactive Visual Circle Icon Node */}
                      <div className="relative z-10 flex-shrink-0">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 ${
                          isSelected 
                            ? 'bg-blue-500 text-white shadow-lg shadow-blue-500/20' 
                            : isCompleted 
                              ? 'bg-emerald-50 border border-emerald-200 text-emerald-500'
                              : isInProgress
                                ? 'bg-amber-50 border border-amber-200 text-amber-500'
                                : 'bg-slate-100 border border-slate-200 text-slate-400'
                        }`}>
                          <MilestoneIcon className="w-4 h-4" />
                        </div>
                        
                        {/* Status Little Dot Overlay */}
                        <div className={`absolute -top-1 -right-1 w-3.5 h-3.5 rounded-full border-2 border-white flex items-center justify-center ${
                          isCompleted ? 'bg-emerald-500' : isInProgress ? 'bg-amber-500' : 'bg-slate-400'
                        }`} />
                      </div>

                      {/* Text details inside the timeline row */}
                      <div className="flex-1 min-w-0">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                          <div className="flex items-center gap-2">
                            <span className="font-mono text-[9px] font-black uppercase tracking-widest text-[#ff8e94]">
                              {milestone.phase}
                            </span>
                            <span className="h-1 w-1 bg-slate-300 rounded-full" />
                            <span className="font-mono text-[10px] text-slate-400 font-bold">
                              {milestone.period}
                            </span>
                          </div>
                          
                          {/* Mini Status Badge */}
                          <span className={`self-start sm:self-center font-mono text-[8px] font-black uppercase tracking-widest px-1.5 py-0.5 rounded-md ${
                            isCompleted 
                              ? 'bg-emerald-500/10 text-emerald-600' 
                              : isInProgress 
                                ? 'bg-amber-500/10 text-amber-600 animate-pulse' 
                                : 'bg-slate-500/10 text-slate-600'
                          }`}>
                            {milestone.status}
                          </span>
                        </div>

                        <h3 className="font-display text-base font-black text-slate-800 tracking-tight uppercase mt-1 group-hover:text-blue-500 transition-colors">
                          {milestone.title}
                        </h3>
                        <p className="font-sans text-xs text-slate-500 mt-1 line-clamp-2">
                          {milestone.shortDesc}
                        </p>
                      </div>
                    </motion.div>
                  );
                })}
              </div>

            </div>
          </div>

          {/* Detailed Lab Specifications (Right Column - Spans 5 cols) */}
          <div className="lg:col-span-5">
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedData.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3, ease: 'easeInOut' }}
                className="neu-raised p-6 md:p-8 rounded-[32px] bg-white h-full flex flex-col justify-between relative overflow-hidden"
              >
                {/* Top background accent glow */}
                <div className={`absolute top-0 right-0 w-36 h-36 rounded-full blur-3xl opacity-10 pointer-events-none bg-blue-500`} />

                <div>
                  {/* Phase Metadata HUD */}
                  <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-6">
                    <div className="flex items-center gap-3">
                      <div className={`p-2.5 rounded-2xl bg-slate-100 text-slate-700 ${selectedData.accentColor}`}>
                        <SelectedIcon className="w-5 h-5" />
                      </div>
                      <div>
                        <span className="font-mono text-[9px] text-slate-400 font-bold uppercase tracking-widest block">
                          MILESTONE // SPEC_SHEET
                        </span>
                        <span className="font-display text-sm font-black text-slate-800 uppercase tracking-tight block">
                          {selectedData.phase} Release Details
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <span className={`h-2 w-2 rounded-full ${
                        selectedData.status === 'completed' ? 'bg-emerald-500' : selectedData.status === 'in-progress' ? 'bg-amber-500 animate-pulse' : 'bg-slate-400'
                      }`} />
                      <span className="font-mono text-[9px] text-slate-400 font-black uppercase tracking-widest">
                        {selectedData.status}
                      </span>
                    </div>
                  </div>

                  {/* Period Block */}
                  <div className="mb-6 py-2 px-3.5 rounded-xl neu-inset bg-slate-50/50 flex justify-between items-center">
                    <span className="font-mono text-[10px] text-slate-400 font-bold uppercase">Launch Window</span>
                    <span className="font-mono text-xs text-slate-800 font-black tracking-wider uppercase bg-white px-2.5 py-1 rounded-lg border border-slate-100 shadow-sm">
                      {selectedData.period}
                    </span>
                  </div>

                  {/* Title & Detailed narrative */}
                  <div className="space-y-3 mb-6">
                    <h3 className="font-display text-xl font-black text-slate-800 uppercase tracking-tight leading-none">
                      {selectedData.title}
                    </h3>
                    <p className="font-sans text-xs text-slate-500 leading-relaxed">
                      {selectedData.detailedDesc}
                    </p>
                  </div>

                  {/* Key achievements / Features lists */}
                  <div className="mb-6">
                    <span className="font-mono text-[9px] text-slate-400 font-bold uppercase tracking-widest block mb-2.5">
                      RELEASE_CAPABILITIES
                    </span>
                    <div className="space-y-2">
                      {selectedData.keyFeatures.map((feat, i) => (
                        <div key={i} className="flex gap-2.5 text-xs text-slate-600 font-sans leading-relaxed">
                          <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Integrated Technologies */}
                  <div>
                    <span className="font-mono text-[9px] text-slate-400 font-bold uppercase tracking-widest block mb-2.5">
                      INTEGRATED_TECHNOLOGIES
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {selectedData.technologies.map((tech, i) => (
                        <span 
                          key={i} 
                          className="font-mono text-[9px] font-black tracking-widest text-slate-500 bg-slate-50 border border-slate-100 px-2.5 py-1 rounded-lg shadow-sm"
                        >
                          {tech.toUpperCase()}
                        </span>
                      ))}
                    </div>
                  </div>

                </div>

                {/* Simulated Spec Verification */}
                <div className="mt-8 pt-4 border-t border-slate-100 flex items-center justify-between">
                  <span className="font-mono text-[9px] text-slate-400 uppercase">SYS_LOCK_HASH: PK_023</span>
                  <div className="flex items-center gap-1">
                    <span className="h-1.5 w-1.5 bg-emerald-500 rounded-full" />
                    <span className="font-mono text-[8px] text-slate-400">SECURE PIPELINE VALIDATED</span>
                  </div>
                </div>

              </motion.div>
            </AnimatePresence>
          </div>

        </div>

      </motion.div>
    </section>
  );
}

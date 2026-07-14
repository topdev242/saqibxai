
import { useState, useEffect } from 'react';
import { Terminal, Phone, ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';
import Header from './components/Header';
import NeumorphicControlPanel from './components/NeumorphicControlPanel';
import BentoAbout from './components/BentoAbout';
import SkillsDashboard from './components/SkillsDashboard';
import TechStack from './components/TechStack';
import CreativeGallery from './components/CreativeGallery';
import DigitalTwinChat from './components/DigitalTwinChat';
import SocialBento from './components/SocialBento';
import Footer from './components/Footer';
import ScrollTypewriter from './components/ScrollTypewriter';
import AutoCoder from './components/AutoCoder';
import Roadmap from './components/Roadmap';
import ProjectRoadmap from './components/ProjectRoadmap';
import { PERSONAL_INFO } from './data';
import { Award } from 'lucide-react';
import LivePreviewEmbed from './components/LivePreviewEmbed';
import SEOArticle from './components/SEOArticle';

const fadeInUp = {
  hidden: { opacity: 0, y: 50 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.22, 1, 0.36, 1] as const
    }
  }
};

export default function App() {
  const [activeRoleIndex, setActiveRoleIndex] = useState(0);
  const roles = [
    'CREATIVE VISUAL ARTIST',
    'AI AGENT ARCHITECT',
    'HIGH-END VIDEO EDITOR',
    'FULL-STACK DEVELOPER',
    'CONTENT CREATOR',
  ];

  useEffect(() => {
    // Dynamic role rotation sequence
    const interval = setInterval(() => {
      setActiveRoleIndex((prev) => (prev + 1) % roles.length);
    }, 2800);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative min-h-screen bg-dark-void text-slate-800 selection:bg-[#ff8e94] selection:text-white font-sans scroll-smooth grid-lines">

      {/* Sticky Science HUD Header */}
      <Header />

      {/* Main Container */}
      <main className="relative z-10 pt-20">
        
        {/* HERO SECTION WITH INTERACTIVE NEUMORPHIC PLAYGROUND */}
        <motion.section id="home" className="relative min-h-[calc(100vh-80px)] flex items-center lg:items-start justify-center py-12 lg:pt-8 px-4 md:px-8 overflow-hidden" initial="hidden" whileInView="visible" viewport={{ once: false }} variants={fadeInUp}>
          
          <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center lg:items-start">
            
            {/* Left Column: Interactive Neumorphic Control Panel */}
            <div className="lg:col-span-5 order-2 lg:order-1 flex items-center justify-center relative w-full">
              <NeumorphicControlPanel />
            </div>

            {/* Right Column: Combined Profile Card & Biography details */}
            <div className="lg:col-span-7 order-1 lg:order-2 w-full">
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-8 items-center sm:items-start">
                
                {/* Profile Picture Card & WhatsApp QR */}
                <div className="sm:col-span-5 flex flex-col gap-6 items-center sm:items-stretch w-full">
                  {/* Avatar card */}
                  <div className="w-full max-w-[260px] mx-auto sm:mx-0 neu-raised p-5 rounded-[32px] flex flex-col justify-between relative overflow-hidden group">
                    <div className="absolute inset-0 bg-gradient-to-br from-[#ff8e94]/5 via-transparent to-transparent pointer-events-none" />
                    
                    <div className="flex items-center justify-between w-full mb-4 z-10">
                      <span className="font-mono text-[9px] text-[#ff8e94] font-bold tracking-widest uppercase">LIVE_AVATAR // LOG_01</span>
                      <div className="flex h-2 w-2 rounded-full bg-[#ff8e94] shadow-[0_0_8px_#ff8e94] animate-pulse" />
                    </div>

                    <div className="my-3 relative w-40 h-40 mx-auto flex items-center justify-center rounded-full p-2.5">
                      <div className="absolute inset-0 rounded-full border border-dashed border-[#ff8e94]/30 animate-[spin_15s_linear_infinite]" />
                      
                      <div className="w-full h-full rounded-full overflow-hidden border-2 border-white bg-slate-200 shadow-md group-hover:scale-[1.03] transition-transform duration-500">
                        <img
                          src={PERSONAL_INFO.profileImages[0]}
                          alt="Muhammad Saqib Profile"
                          className="w-full h-full object-cover transition-all duration-300 group-hover:brightness-105"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                    </div>

                    <div className="text-center z-10 mt-3">
                      <div className="font-display text-sm text-slate-800 font-black uppercase tracking-wider">Muhammad Saqib</div>
                      <div className="font-mono text-[9px] text-[#ff8e94] font-bold tracking-widest uppercase mt-0.5">Creative Master</div>
                    </div>
                  </div>

                  {/* QR Code Card */}
                  <div className="w-full max-w-[260px] mx-auto sm:mx-0 neu-raised p-4 rounded-[32px] flex flex-col items-center justify-center relative overflow-hidden group transition-all duration-300 hover:scale-[1.02] hover:-translate-y-1">
                    <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 via-transparent to-transparent pointer-events-none" />
                    
                    <div className="flex items-center justify-between w-full mb-3 z-10">
                      <span className="font-mono text-[9px] text-emerald-600 font-bold tracking-widest uppercase">SCAN_WHATSAPP // QR_01</span>
                      <div className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500 shadow-[0_0_8px_#10b981]"></span>
                      </div>
                    </div>

                    <div className="relative p-3 bg-white rounded-2xl neu-inset shadow-inner flex items-center justify-center overflow-hidden w-40 h-40">
                      {/* Scanning visual laser line effect */}
                      <div className="absolute left-0 right-0 h-0.5 bg-emerald-500 opacity-60 shadow-[0_0_8px_#10b981] animate-[bounce_3s_infinite_ease-in-out]" />
                      
                      <img 
                        src="https://api.qrserver.com/v1/create-qr-code/?size=160x160&data=https%3A%2F%2Fwa.me%2F923483239440&color=0f172a&bgcolor=ffffff"
                        alt="WhatsApp QR Code"
                        className="w-32 h-32 relative z-10 select-none pointer-events-none"
                        referrerPolicy="no-referrer"
                      />
                    </div>

                    <div className="text-center z-10 mt-3">
                      <span className="font-mono text-[9px] text-slate-500 font-bold block">SCAN TO CHAT INSTANTLY</span>
                      <span className="font-sans text-[10px] text-slate-800 font-black mt-0.5 block">+92 348 3239440</span>
                    </div>
                  </div>
                </div>

                {/* Text Content */}
                <div className="sm:col-span-7 flex flex-col justify-center space-y-5 text-left relative">
                  
                  {/* Telemetry notification badge */}
                  <div className="flex flex-col space-y-3">
                    <span className="font-mono text-xs text-[#ff8e94] tracking-[0.25em] uppercase font-bold">
                      // PORTFOLIO_INITIALIZED: 2026
                    </span>
                    <div className="inline-flex items-center gap-2 max-w-max px-4 py-2 rounded-full neu-inset-sm">
                      <span className="status-orb animate-pulse" />
                      <span className="font-mono text-[10px] uppercase tracking-widest text-slate-600 font-bold">
                        SECURE ENGINE // STYLE COMPLIANT
                      </span>
                    </div>
                  </div>

                  {/* Outstanding large display header */}
                  <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-black text-slate-800 tracking-tighter leading-[0.85] uppercase mb-1">
                    MUHAMMAD<br />
                    <span className="text-stroke block">SAQIB</span>
                  </h1>

                  {/* Dynamic blinking role tagline */}
                  <div className="font-mono text-xs md:text-sm text-slate-600 tracking-wider h-8 flex items-center gap-2">
                    <Terminal className="w-4 h-4 text-[#ff8e94] animate-pulse" />
                    <span className="text-slate-800 font-bold tracking-widest uppercase transition-opacity duration-300">
                      {roles[activeRoleIndex]}
                    </span>
                    <span className="w-1.5 h-3.5 bg-[#ff8e94] animate-pulse inline-block" />
                  </div>

                  <p className="text-slate-600 font-sans text-xs md:text-sm leading-relaxed min-h-[3rem]">
                    <ScrollTypewriter 
                      text="I am Muhammad Saqib, a 17-year-old developer and visual master deploying futuristic custom Soft UI web designs, elite visual graphics, video edits, and advanced AI agent models." 
                      delay={800} 
                      speed={25}
                    />
                  </p>

                  {/* Immersive UI Skill Badges */}
                  <div className="flex flex-wrap gap-2">
                    <span className="skill-tag text-[10px] py-1 px-2.5">AI Developer</span>
                    <span className="skill-tag text-[10px] py-1 px-2.5">UI Design</span>
                    <span className="skill-tag text-[10px] py-1 px-2.5">Video Production</span>
                    <span className="skill-tag text-[10px] py-1 px-2.5">Web 3.0</span>
                  </div>

                  {/* Call-to-actions buttons */}
                  <div className="flex flex-wrap gap-3 pt-2">
                    
                    {/* Instant WhatsApp link */}
                    <a
                      href="https://wa.me/923483239440"
                      target="_blank"
                      rel="noreferrer"
                      className="neu-btn px-4 py-3 rounded-xl text-[10px] font-mono font-bold tracking-widest text-slate-700 uppercase flex items-center gap-1.5 group outline-none"
                    >
                      <Phone className="w-3.5 h-3.5 text-[#ff8e94] animate-bounce" />
                      <span>Reach on WhatsApp</span>
                    </a>

                    {/* Main Portfolio Link */}
                    <a
                      href="https://saqib.zone.id"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="neu-btn px-4 py-3 rounded-xl text-[10px] font-mono font-bold tracking-widest text-slate-700 uppercase flex items-center gap-1.5 group outline-none border border-emerald-400/30"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-emerald-500 lucide lucide-external-link"><path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/></svg>
                      <span>Main Portfolio (saqib.zone.id)</span>
                    </a>

                    {/* AI Portfolio Portal Link */}
                    <a
                      href="https://mrsaqib242.vercel.app"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="neu-btn px-4 py-3 rounded-xl text-[10px] font-mono font-bold tracking-widest text-slate-700 uppercase flex items-center gap-1.5 group outline-none border border-[#ff8e94]/30"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-[#ff8e94] lucide lucide-external-link"><path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/></svg>
                      <span>AI Portfolio (mrsaqib242.vercel.app)</span>
                    </a>
                  </div>

                  {/* Small telemetry numbers */}
                  <div className="pt-6 grid grid-cols-3 gap-3 border-t border-slate-200">
                    <div>
                      <div className="font-display text-xl lg:text-2xl font-black text-slate-800">17</div>
                      <div className="font-mono text-[8px] text-slate-500 uppercase tracking-widest">Age matrix</div>
                    </div>
                    <div>
                      <div className="font-display text-xl lg:text-2xl font-black text-slate-800">34+</div>
                      <div className="font-mono text-[8px] text-slate-500 uppercase tracking-widest">HQ Artworks</div>
                    </div>
                    <div>
                      <div className="font-display text-xl lg:text-2xl font-black text-slate-800">FSD</div>
                      <div className="font-mono text-[8px] text-slate-500 uppercase tracking-widest">Pakistan Node</div>
                    </div>
                  </div>

                </div>

              </div>
            </div>

          </div>
        </motion.section>

        {/* SECTION 2: SKILLS GAUGES & DIAGNOSTICS */}
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: false, margin: "-100px" }} variants={fadeInUp}>
          <SkillsDashboard />
        </motion.div>

        {/* SECTION 2.5: TECH STACK OVERVIEW */}
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: false, margin: "-100px" }} variants={fadeInUp}>
          <TechStack />
        </motion.div>

        {/* SECTION 3: BENTO BIOGRAPHY GRID */}
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: false, margin: "-100px" }} variants={fadeInUp}>
          <BentoAbout />
        </motion.div>

        {/* SECTION 3.5: AMAZING NEW AUTO-CODING ENGINE SIMULATOR */}
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: false, margin: "-100px" }} variants={fadeInUp}>
          <AutoCoder />
        </motion.div>

        {/* SECTION 3.7: PORTFOLIO PROJECT MILESTONES ROADMAP */}
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: false, margin: "-100px" }} variants={fadeInUp}>
          <ProjectRoadmap />
        </motion.div>

        {/* SECTION 3.75: HIGHLY INTERACTIVE FULL-STACK DEVELOPER ROADMAP 2026 */}
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: false, margin: "-100px" }} variants={fadeInUp}>
          <Roadmap />
        </motion.div>

        {/* SECTION 4: 34 COMPLETE PICTURE EDITS IN MUSEUM LIGHTBOX */}
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: false, margin: "-100px" }} variants={fadeInUp}>
          <CreativeGallery />
        </motion.div>

        {/* SECTION 5: SERVER-SIDE GEMINI CHATBOT DIGITAL TWIN */}
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: false, margin: "-100px" }} variants={fadeInUp}>
          <DigitalTwinChat />
        </motion.div>

        {/* SECTION 6: SOCIAL NETWORKS BENTO GRID */}
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: false, margin: "-100px" }} variants={fadeInUp}>
          <SocialBento />
        </motion.div>

        {/* SECTION 6.5: LIVE WEB SITE EMBED PREVIEW */}
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: false, margin: "-100px" }} variants={fadeInUp}>
          <LivePreviewEmbed />
        </motion.div>

        {/* SECTION 6.75: RESPONSIVE GLASSMORPHIC AUTHORITY SEO ARTICLE */}
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: false, margin: "-100px" }} variants={fadeInUp}>
          <SEOArticle />
        </motion.div>

      </main>

      {/* SECTION 7: DETAILED FOOTER WITH CYBER CONTACT RECEIPT SYSTEM */}
      <Footer />
    </div>
  );
}

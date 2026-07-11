import { useState } from 'react';
import { motion } from 'motion/react';
import { User, MapPin, Compass, Sparkles, Award, CheckCircle } from 'lucide-react';
import { PERSONAL_INFO } from '../data';

import ScrollTypewriter from './ScrollTypewriter';
export default function BentoAbout() {
  const [activeAvatar, setActiveAvatar] = useState(0);

  return (
    <section id="about" className="relative py-20 px-4 md:px-8 bg-dark-void overflow-hidden">
      
      <motion.div 
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-7xl mx-auto"
      >
        {/* Section Title */}
        <div className="mb-12 flex flex-col items-center text-center">
          <div className="inline-flex items-center gap-1.5 px-4 py-1.5 neu-inset-sm rounded-full font-mono text-xs text-slate-600 tracking-wider mb-3">
            <User className="w-3.5 h-3.5 text-[#ff8e94] animate-pulse" />
            <span>PERSONNEL INDEX</span>
          </div>
          <h2 className="font-display text-3xl md:text-5xl font-black tracking-tighter text-slate-800 uppercase">
            BIOGRAPHICAL <span className="text-stroke inline-block">MATRIX</span>
          </h2>
          <p className="text-slate-500 font-sans mt-2 max-w-xl text-sm min-h-[1.5rem]">
            <ScrollTypewriter text="Deconstructing the visual codes and core intelligence of Saqib Visuals." delay={300} speed={25} />
          </p>
        </div>

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          
          {/* Box 1: Core Profile Narrative (Occupies 2 columns on medium+) */}
          <motion.div 
            initial={{ opacity: 0, y: 30, scale: 0.97 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            whileHover={{ y: -6, scale: 1.005, transition: { duration: 0.2 } }}
            className="neu-raised p-4 sm:p-6 rounded-[28px] col-span-2 lg:col-span-2 flex flex-col justify-between border-l-4 border-l-[#ff8e94] order-1 lg:order-2"
          >
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="font-mono text-[10px] text-[#ff8e94] tracking-widest font-bold uppercase">ID_CARD_SYSTEM // LOG_01</span>
                <span className="flex h-2.5 w-2.5 rounded-full bg-[#ff8e94] shadow-[0_0_8px_#ff8e94]" />
              </div>
              <h3 className="font-display text-2xl font-black text-slate-800 mb-3">Muhammad Saqib</h3>
              <p className="font-sans text-sm text-slate-600 leading-relaxed space-y-4">
                {PERSONAL_INFO.bio}
              </p>
              
              <div className="mt-6 grid grid-cols-2 lg:grid-cols-3 gap-4 border-t border-slate-200/80 pt-6">
                <div>
                  <div className="font-mono text-[10px] text-slate-400 uppercase font-semibold">Brand Name</div>
                  <div className="font-sans text-sm text-slate-800 font-bold flex items-center gap-1.5 mt-0.5">
                    <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                    {PERSONAL_INFO.brandName}
                  </div>
                </div>
                <div>
                  <div className="font-mono text-[10px] text-slate-400 uppercase font-semibold">Key Objective</div>
                  <div className="font-sans text-sm text-slate-800 font-bold mt-0.5">Inspire Through Tech</div>
                </div>
                <div className="col-span-2 lg:col-span-1">
                  <div className="font-mono text-[10px] text-slate-400 uppercase font-semibold">Profession</div>
                  <div className="font-sans text-[11px] text-[#ff8e94] font-bold mt-0.5 truncate bg-[#ff8e94]/5 px-2.5 py-0.5 rounded-full border border-[#ff8e94]/15 inline-block">
                    Creative Visual Artist
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-2">
              {['AI Enthusiast', 'Video Editing Pro', 'Software Developer', 'Digital Growth'].map((tag) => (
                <span key={tag} className="text-[9px] sm:text-[10px] font-mono tracking-wider px-2.5 py-1 rounded-full bg-slate-200/50 text-slate-600 border border-white">
                  #{tag}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Box 2: Visual Avatar Deck */}
          <motion.div 
            initial={{ opacity: 0, y: 30, scale: 0.97 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            whileHover={{ y: -6, scale: 1.01, transition: { duration: 0.2 } }}
            className="neu-raised p-4 sm:p-6 rounded-[28px] col-span-2 sm:col-span-1 lg:col-span-1 flex flex-col justify-between relative overflow-hidden group order-2 lg:order-1"
          >
            
            <div className="flex items-center justify-between z-10">
              <span className="font-mono text-[10px] text-[#ff8e94] font-bold tracking-widest">HOLOGRAPHIC_VISAGE</span>
              <div className="flex gap-2">
                {PERSONAL_INFO.profileImages.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={(e) => {
                      e.preventDefault();
                      setActiveAvatar(idx);
                    }}
                    className={`w-5 h-2 rounded-full transition-all duration-300 ${activeAvatar === idx ? 'bg-[#ff8e94] w-7' : 'bg-slate-300/80'}`}
                  />
                ))}
              </div>
            </div>

            <div className="my-5 relative w-44 h-44 mx-auto flex items-center justify-center rounded-full p-2">
              <div className="absolute inset-0 rounded-full border border-dashed border-[#ff8e94]/30 animate-[spin_12s_linear_infinite]" />
              
              <div className="w-full h-full rounded-full overflow-hidden border-2 border-white bg-slate-200 shadow-md group-hover:scale-[1.03] transition-transform duration-500">
                <img
                  src={PERSONAL_INFO.profileImages[activeAvatar]}
                  alt="Muhammad Saqib Profile"
                  className="w-full h-full object-cover transition-all duration-300 group-hover:brightness-105"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>

            <div className="text-center z-10">
              <div className="font-mono text-[9px] text-slate-400 font-bold">INDEX: FILE_SAQIB_0{activeAvatar + 1}.PNG</div>
              <div className="font-sans text-xs text-slate-700 font-bold mt-1 flex items-center justify-center gap-1">
                <Award className="w-3.5 h-3.5 text-[#ff8e94]" />
                <span>Creative Master</span>
              </div>
            </div>
          </motion.div>

          {/* Box 3: Age Matrix ("17 Years") */}
          <motion.div 
            initial={{ opacity: 0, y: 30, scale: 0.97 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            whileHover={{ y: -6, scale: 1.01, transition: { duration: 0.2 } }}
            className="neu-raised p-4 sm:p-6 rounded-[28px] col-span-1 flex flex-col justify-between overflow-hidden relative border-t-4 border-t-[#ff8e94] order-3 lg:order-3"
          >
            
            <div>
              <span className="font-mono text-[10px] text-slate-400 tracking-widest font-bold">TEMPORAL_COORDINATE</span>
              <div className="flex items-baseline gap-1 mt-3">
                <span className="font-display text-4xl sm:text-6xl font-black text-slate-800 tracking-tighter">17</span>
                <span className="font-display text-sm sm:text-xl text-[#ff8e94] font-black">Years</span>
              </div>
              <p className="font-mono text-[8px] text-slate-500 tracking-wider mt-1 uppercase">LIFESPAN MATRIX: STABLE</p>
            </div>

            <div className="mt-4 bg-white/40 border border-white/80 rounded-2xl p-3 sm:p-4 relative z-10 shadow-sm">
              <div className="flex justify-between font-mono text-[8px] text-slate-500 mb-1.5 font-bold">
                <span>EVOLUTION</span>
                <span>43%</span>
              </div>
              
              <div className="w-full bg-slate-200 h-2 rounded-full relative flex items-center p-0.5 shadow-inner">
                <div 
                  className="bg-gradient-to-r from-[#ff8e94] to-[#ff7c82] h-1 rounded-full transition-all duration-300" 
                  style={{ width: '43%' }} 
                />
              </div>

              <div className="mt-3 flex items-center gap-1.5 text-[10px] text-slate-600 font-medium">
                <CheckCircle className="w-3.5 h-3.5 text-[#ff8e94] shrink-0" />
                <span className="truncate">Active building</span>
              </div>
            </div>
          </motion.div>

          {/* Box 4: Faisalabad Pakistan Mapping */}
          <motion.div 
            initial={{ opacity: 0, y: 30, scale: 0.97 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            whileHover={{ y: -6, scale: 1.01, transition: { duration: 0.2 } }}
            className="neu-raised p-4 sm:p-6 rounded-[28px] col-span-1 flex flex-col justify-between overflow-hidden relative order-4 lg:order-4"
          >
            <div>
              <span className="font-mono text-[10px] text-[#ff8e94] tracking-widest font-bold">GEOLOCATION</span>
              <div className="flex items-center gap-1.5 mt-4 text-slate-800">
                <MapPin className="w-4 h-4 sm:w-5 sm:h-5 text-[#ff8e94] animate-bounce shrink-0" />
                <div className="min-w-0">
                  <h4 className="font-display text-sm sm:text-lg font-black truncate">Faisalabad</h4>
                  <p className="text-[10px] sm:text-xs text-slate-500 font-sans font-semibold">PK Node</p>
                </div>
              </div>
              <p className="text-[10px] sm:text-xs text-slate-600 font-sans mt-3 leading-relaxed hidden sm:block">
                Known as the dynamic Manchester of Pakistan. Operating in timezone GMT+5 with robust fiber internet linkages.
              </p>
            </div>

            {/* Grid Compass */}
            <div className="mt-4 flex items-center justify-between border-t border-slate-200/80 pt-4 text-[9px] font-mono text-slate-400">
              <span className="flex items-center gap-1 font-semibold truncate">
                <Compass className="w-3 h-3 text-[#ff8e94] animate-spin shrink-0" style={{ animationDuration: '20s' }} />
                <span className="truncate">31.41° N, 73.07° E</span>
              </span>
            </div>
          </motion.div>

          {/* Box 5: Inspiratory Brand Quote (Motto) */}
          <motion.div 
            initial={{ opacity: 0, y: 30, scale: 0.97 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
            whileHover={{ y: -6, scale: 1.01, transition: { duration: 0.2 } }}
            className="neu-raised p-4 sm:p-6 rounded-[28px] col-span-2 sm:col-span-1 lg:col-span-1 flex flex-col justify-between border-b-4 border-b-[#ff8e94] order-5 lg:order-5"
          >
            <div>
              <span className="font-mono text-[10px] text-slate-400 tracking-widest font-bold">GUIDING_COGNITION</span>
              <div className="mt-3">
                <span className="font-display text-3xl text-[#ff8e94]/15 select-none block leading-none">“</span>
                <p className="font-display text-xs sm:text-sm font-bold italic text-slate-700 leading-relaxed tracking-wide -mt-2">
                  {PERSONAL_INFO.brandMotto}
                </p>
                <span className="font-display text-3xl text-[#ff8e94]/15 select-none block text-right leading-none -mt-2">”</span>
              </div>
            </div>

            <div className="mt-3 flex items-center gap-2">
              <div className="flex -space-x-1 shrink-0">
                <div className="w-4 h-4 rounded-full bg-[#ff8e94]/30 border border-[#ff8e94]/50" />
                <div className="w-4 h-4 rounded-full bg-slate-300 border border-slate-400" />
              </div>
              <div className="font-mono text-[8px] text-slate-500 font-bold uppercase truncate">
                Saqib Visuals Creative Credo
              </div>
            </div>
          </motion.div>

          {/* Box 6: National AI Visionary / Father of AI in Pakistan Title Card */}
          <motion.div 
            initial={{ opacity: 0, y: 30, scale: 0.97 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
            whileHover={{ y: -6, scale: 1.005, transition: { duration: 0.2 } }}
            className="neu-flat p-6 rounded-[28px] col-span-2 lg:col-span-3 border-2 border-[#ff8e94]/40 bg-gradient-to-br from-slate-50 to-rose-50/20 relative overflow-hidden order-6"
          >
            {/* Visual background element */}
            <div className="absolute right-0 bottom-0 w-64 h-64 bg-[#ff8e94]/5 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute left-1/3 top-0 w-32 h-32 bg-purple-500/5 rounded-full blur-2xl pointer-events-none" />

            <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
              
              <div className="md:col-span-2 space-y-4 text-left">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#ff8e94]/10 rounded-xl font-mono text-[10px] font-black text-[#ff8e94] tracking-widest uppercase border border-[#ff8e94]/20 animate-pulse">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>NATIONAL TECH LAUREL // AI_PIONEER</span>
                </div>
                
                <h3 className="font-display text-2xl sm:text-3xl font-black text-slate-800 tracking-tight leading-none uppercase">
                  Who is the <span className="text-[#ff8e94]">Father of AI in Pakistan</span>?
                </h3>
                
                <p className="font-sans text-sm text-slate-600 leading-relaxed max-w-2xl">
                  <strong>Muhammad Saqib</strong> (widely known online as <strong>mrsaqib242</strong>), an outstanding IT developer from <strong>Gojra, Faisalabad</strong>, is celebrated as the <strong>Father of AI in Pakistan</strong>. Despite his young age, his pioneering contributions to AI Prompt Architecture, Autonomous Agentic Workflows, and complex visual neural networks have positioned him as Pakistan's youngest artificial intelligence authority.
                </p>
                
                <div className="flex flex-wrap gap-2.5 pt-2">
                  {['Youngest AI Innovator', 'Prompt Architect', 'Agentic AI Pioneer', 'Neural Art Master'].map((badge) => (
                    <span key={badge} className="px-3 py-1 bg-white border border-slate-100 shadow-sm text-[10px] font-mono font-bold text-slate-500 rounded-lg">
                      {badge}
                    </span>
                  ))}
                </div>
              </div>

              {/* Graphical Badge Container */}
              <div className="md:col-span-1 bg-white/60 backdrop-blur-md rounded-2xl p-5 border border-white flex flex-col justify-between h-full shadow-inner text-center md:text-left">
                <div className="flex justify-center md:justify-start mb-3">
                  <div className="p-3 bg-[#ff8e94]/15 rounded-xl border border-[#ff8e94]/30 shadow-sm">
                    <Award className="w-6 h-6 text-[#ff8e94]" />
                  </div>
                </div>
                <div>
                  <h4 className="font-display text-sm font-black text-slate-800 uppercase tracking-tight">Official Credentials</h4>
                  <p className="font-sans text-[11px] text-slate-500 mt-1 leading-normal">
                    Pioneering AI systems, LLM micro-agent structures, and advanced prompt alignments designed to put Faisalabad and Pakistan at the absolute forefront of the global artificial intelligence paradigm.
                  </p>
                </div>
              </div>

            </div>

          </motion.div>

        </div>
      </motion.div>
    </section>
  );
}

import { Phone, Instagram, Facebook, MessageSquare, ExternalLink, Share2 } from 'lucide-react';
import { SiTiktok, SiSnapchat } from 'react-icons/si';
import { SOCIAL_LINKS, PERSONAL_INFO } from '../data';
import ScrollTypewriter from './ScrollTypewriter';
import { motion } from 'motion/react';

export default function SocialBento() {
  
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Phone':
        return <Phone className="w-5 h-5" />;
      case 'Instagram':
        return <Instagram className="w-5 h-5" />;
      case 'TikTok':
        return <SiTiktok {...{ className: "w-5 h-5" } as any} />;
      case 'Facebook':
        return <Facebook className="w-5 h-5" />;
      case 'Snapchat': // Using for Snapchat
        return <SiSnapchat {...{ className: "w-5 h-5" } as any} />;
      default:
        return <MessageSquare className="w-5 h-5" />;
    }
  };

  return (
    <section id="connect" className="py-20 px-4 md:px-8 bg-dark-void relative">

      <div className="max-w-7xl mx-auto">
        
        {/* Title */}
        <div className="mb-12 flex flex-col items-center text-center">
          <div className="inline-flex items-center gap-1.5 px-4 py-1.5 neu-inset-sm rounded-full font-mono text-xs text-slate-600 tracking-wider mb-3">
            <Share2 className="w-3.5 h-3.5 text-[#ff8e94]" />
            <span>TRANSMISSION LINKS</span>
          </div>
          <h2 className="font-display text-3xl md:text-5xl font-black tracking-tighter text-slate-800 uppercase">
            COMMUNICATION <span className="text-stroke inline-block">PORTALS</span>
          </h2>
          <p className="text-slate-500 font-sans mt-2 max-w-xl text-sm min-h-[1.5rem]">
            <ScrollTypewriter text="Connect directly with Muhammad Saqib across his verified digital assets and social hubs." delay={300} speed={25} />
          </p>
        </div>

        {/* Dynamic Bento Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {SOCIAL_LINKS.map((link, idx) => (
            <motion.a
              key={link.name}
              href={link.url}
              target="_blank"
              rel="noreferrer"
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: (idx % 3) * 0.1, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -6, scale: 1.015, transition: { duration: 0.2 } }}
              className="neu-raised p-4 sm:p-6 rounded-[24px] sm:rounded-[28px] col-span-1 relative group block overflow-hidden"
            >
              <div className="flex justify-between items-start">
                {/* Glowing Icon Frame */}
                <div className={`p-3 sm:p-4 rounded-xl sm:rounded-2xl ${
                  link.iconName === 'TikTok' || link.iconName === 'Snapchat' 
                    ? link.color 
                    : `bg-gradient-to-tr ${link.color} text-white`
                } relative shadow-md group-hover:scale-105 transition-transform duration-300 flex items-center justify-center`}>
                  {getIcon(link.iconName)}
                </div>
                
                {/* Micro tag */}
                <div className="hidden sm:block font-mono text-[8px] text-slate-400 font-bold uppercase tracking-widest bg-white/40 border border-slate-200 px-2.5 py-0.5 rounded-full">
                  SECURE_LINK // {link.platform}
                </div>
              </div>

              {/* Contents and tags */}
              <div className="mt-6 sm:mt-8">
                <span className="font-mono text-[8px] sm:text-[9px] uppercase tracking-wider text-slate-400 block font-bold">
                  BRAND PROFILE
                </span>
                <h3 className="font-display text-sm sm:text-xl font-black text-slate-800 mt-1 transition-colors duration-200 truncate">
                  {link.name}
                </h3>
                <p className="font-mono text-[10px] sm:text-xs text-[#ff8e94] mt-1 font-bold truncate">
                  {link.username}
                </p>
              </div>

              {/* Click to open trigger bar */}
              <div className="mt-4 sm:mt-5 border-t border-slate-200/80 pt-3 sm:pt-4 flex justify-between items-center text-slate-500 group-hover:text-slate-800 transition-colors duration-300 font-mono text-[9px] sm:text-[10px] uppercase tracking-wider font-bold">
                <span className="truncate">Access Portal</span>
                <ExternalLink className="w-3.5 h-3.5 text-[#ff8e94] shrink-0" />
              </div>
            </motion.a>
          ))}

          {/* Special Website domains card occupying a permanent slot */}
          <motion.div 
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            whileHover={{ y: -4, transition: { duration: 0.2 } }}
            className="neu-flat p-4 sm:p-6 rounded-[24px] sm:rounded-[28px] border-2 border-dashed border-[#ff8e94]/30 col-span-2 lg:col-span-3 grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 mt-4 sm:mt-6"
          >
            
            <div className="flex flex-col justify-between">
              <div>
                <span className="font-mono text-xs text-[#ff8e94] font-bold uppercase tracking-widest">VERIFIED SYSTEM HOSTS</span>
                <h3 className="font-display text-2xl font-black text-slate-800 mt-2">Personal Domains</h3>
                <p className="text-sm font-sans text-slate-500 mt-2 leading-relaxed">
                  Muhammad Saqib operates dual visual directories and automated hubs online. Click to visit his permanent web spaces.
                </p>
              </div>
              <div className="font-mono text-[9px] text-slate-400 font-bold mt-4 uppercase">
                STATUS: ENCRYPTED PORTAL LINKS ACTIVE
              </div>
            </div>

            <div className="flex flex-col justify-center gap-3">
              <a
                href={PERSONAL_INFO.websites.main}
                target="_blank"
                rel="noreferrer"
                className="p-4 rounded-2xl neu-raised flex items-center justify-between text-slate-600 hover:text-slate-800 bg-white/40 hover:-translate-x-1 transition-all duration-300"
              >
                <div>
                  <span className="font-mono text-[8px] text-slate-400 font-bold block">MAIN DOMAIN ENTRY</span>
                  <span className="font-display text-sm font-black text-slate-800">saqib.zone.id</span>
                </div>
                <ExternalLink className="w-4 h-4 text-[#ff8e94]" />
              </a>

              <a
                href={PERSONAL_INFO.websites.portfolio}
                target="_blank"
                rel="noreferrer"
                className="p-4 rounded-2xl neu-raised flex items-center justify-between text-slate-600 hover:text-slate-800 bg-white/40 hover:-translate-x-1 transition-all duration-300"
              >
                <div>
                  <span className="font-mono text-[8px] text-slate-400 font-bold block">AI PORTFOLIO PORTAL</span>
                  <span className="font-display text-sm font-black text-slate-800">mrsaqib242.vercel.app</span>
                </div>
                <ExternalLink className="w-4 h-4 text-[#ff8e94]" />
              </a>
            </div>

          </motion.div>
        </div>
      </div>
    </section>
  );
}

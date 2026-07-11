import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Compass, Eye, X, ChevronLeft, ChevronRight, Download, Image as ImageIcon } from 'lucide-react';
import { GALLERY_ITEMS } from '../data';
import { GalleryItem } from '../types';
import ScrollTypewriter from './ScrollTypewriter';

export default function CreativeGallery() {
  const [selectedFilter, setSelectedFilter] = useState<'All' | 'Photorealistic' | 'Editorial' | 'Visual FX' | 'Tech AI'>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [visibleCount, setVisibleCount] = useState(12); // Initial visible count
  const [showAllModules, setShowAllModules] = useState(false);

  // Filter categories
  const categories = ['All', 'Photorealistic', 'Editorial', 'Visual FX', 'Tech AI'];

  // Handle filtered list
  const filteredItems = selectedFilter === 'All'
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter((item) => item.category === selectedFilter);

  // Sliced items based on Load More / Expand
  const currentItems = showAllModules ? filteredItems : filteredItems.slice(0, visibleCount);

  // Lightbox functions - navigation
  const openLightbox = (id: string) => {
    const index = filteredItems.findIndex((item) => item.id === id);
    if (index !== -1) {
      setLightboxIndex(index);
    }
  };

  const closeLightbox = () => {
    setLightboxIndex(null);
  };

  const nextSlide = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (lightboxIndex === null) return;
    setLightboxIndex((prev) => (prev !== null && prev < filteredItems.length - 1 ? prev + 1 : 0));
  };

  const prevSlide = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (lightboxIndex === null) return;
    setLightboxIndex((prev) => (prev !== null && prev > 0 ? prev - 1 : filteredItems.length - 1));
  };

  // Keyboard navigation for Lightbox
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (lightboxIndex === null) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowRight') nextSlide();
      if (e.key === 'ArrowLeft') prevSlide();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, filteredItems]);

  const activeItem: GalleryItem | null = lightboxIndex !== null ? filteredItems[lightboxIndex] : null;

  return (
    <section id="gallery" className="relative py-20 px-4 md:px-8 bg-dark-void overflow-hidden">

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-7xl mx-auto"
      >
        
        {/* Title Heading */}
        <div className="mb-12 flex flex-col items-center text-center">
          <div className="inline-flex items-center gap-1.5 px-4 py-1.5 neu-inset-sm rounded-full font-mono text-xs text-slate-600 tracking-wider mb-3">
            <ImageIcon className="w-3.5 h-3.5 text-[#ff8e94] animate-pulse" />
            <span>MUSEUM VAULT</span>
          </div>
          <h2 className="font-display text-3xl md:text-5xl font-black tracking-tighter text-slate-800 uppercase">
            CREATIVE VISUAL <span className="text-stroke inline-block">MUSEUM</span>
          </h2>
          <p className="text-slate-500 font-sans mt-2 max-w-xl text-sm min-h-[1.5rem]">
            <ScrollTypewriter text="Detailed art gallery of high-precision dynamic photo manipulations, edits, and CGI projects from Pakistan." delay={300} speed={25} />
          </p>
        </div>

        {/* Dynamic Category Filters */}
        <div className="flex flex-wrap justify-center gap-3 mb-10 z-10 relative">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => {
                setSelectedFilter(cat as any);
                setShowAllModules(false); // Reset load more
              }}
              className={`px-5 py-2.5 rounded-full font-mono text-xs font-bold uppercase tracking-wider transition-all duration-300 ${
                selectedFilter === cat
                  ? 'neu-inset text-[#ff8e94] font-black'
                  : 'neu-raised text-slate-600 hover:text-slate-800'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Dynamic Gallery Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-6">
          {currentItems.map((item, idx) => (
            <motion.div
              key={item.id}
              onClick={() => openLightbox(item.id)}
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: (idx % 4) * 0.08, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -6, scale: 1.02, transition: { duration: 0.2 } }}
              className="neu-raised p-2 sm:p-3 rounded-[20px] sm:rounded-[24px] cursor-pointer relative group flex flex-col justify-between"
            >
              {/* Media Container with HUD grid */}
              <div className="relative aspect-square overflow-hidden bg-slate-100 rounded-2xl flex items-center justify-center">
                
                {/* Cyber Scanner overlay lines */}
                <div className="absolute top-2.5 left-2.5 z-10 font-mono text-[9px] text-[#ff8e94] tracking-widest bg-[#ecf0f3] px-2 py-0.5 rounded-lg font-bold shadow-sm">
                  REF_0{idx + 1}
                </div>

                <img
                  src={item.url}
                  alt={item.title}
                  className="w-full h-full object-cover transition-all duration-500"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                />

                {/* Overlaid View Details Screen */}
                <div className="absolute inset-0 bg-slate-900/60 flex flex-col items-center justify-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="w-11 h-11 rounded-full bg-[#ff8e94]/20 border border-[#ff8e94]/40 flex items-center justify-center">
                    <Eye className="w-5 h-5 text-white" />
                  </div>
                  <span className="font-mono text-[10px] tracking-widest text-white font-bold">SCAN CHROME</span>
                </div>
              </div>

              {/* Title Content glass panel */}
              <div className="p-2 sm:p-3.5 pt-3 sm:pt-4">
                <span className="font-mono text-[8px] sm:text-[9px] text-[#ff8e94] uppercase tracking-widest block mb-0.5 sm:mb-1 font-bold">
                  {item.category}
                </span>
                <h3 className="font-display text-xs sm:text-sm font-bold text-slate-800 truncate max-w-full">
                  {item.title}
                </h3>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Load More Trigger Panel */}
        {filteredItems.length > visibleCount && !showAllModules && (
          <div className="mt-12 flex justify-center">
            <button
              onClick={() => setShowAllModules(true)}
              className="neu-btn px-8 py-3.5 rounded-full font-mono text-xs font-bold uppercase tracking-widest text-slate-700 flex items-center gap-2.5"
            >
              <Compass className="w-4 h-4 text-[#ff8e94] animate-spin" style={{ animationDuration: '6s' }} />
              <span>Explore Comprehensive Vault ({filteredItems.length - visibleCount} Remaining)</span>
            </button>
          </div>
        )}

        {/* Lightbox Overlay */}
        {activeItem && (
          <div
            onClick={closeLightbox}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/90 backdrop-blur-md animate-fade-in"
          >
            {/* Close Button */}
            <button
              onClick={closeLightbox}
              className="absolute top-6 right-6 z-50 w-11 h-11 rounded-full bg-[#ecf0f3] border border-white flex items-center justify-center hover:scale-105 text-slate-700 transition-all cursor-pointer shadow-md"
            >
              <X className="w-5 h-5 text-[#ff8e94]" />
            </button>

            {/* Previous Slide Button */}
            <button
              onClick={prevSlide}
              className="absolute left-6 z-50 w-11 h-11 rounded-full bg-[#ecf0f3] border border-white flex items-center justify-center hover:scale-105 text-slate-700 transition-all cursor-pointer shadow-md"
            >
              <ChevronLeft className="w-6 h-6 text-[#ff8e94]" />
            </button>

            {/* Next Slide Button */}
            <button
              onClick={nextSlide}
              className="absolute right-6 z-50 w-11 h-11 rounded-full bg-[#ecf0f3] border border-white flex items-center justify-center hover:scale-105 text-slate-700 transition-all cursor-pointer shadow-md"
            >
              <ChevronRight className="w-6 h-6 text-[#ff8e94]" />
            </button>

            {/* Inner Lightbox Bento Body */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="max-w-5xl w-full bg-[#ecf0f3] rounded-[32px] p-5 md:p-6 overflow-hidden border border-white shadow-2xl grid grid-cols-1 md:grid-cols-3 max-h-[90vh]"
            >
              {/* Media viewer panel (Occupies 2 Cols) */}
              <div className="md:col-span-2 relative bg-slate-200/80 rounded-2xl flex items-center justify-center max-h-[50vh] md:max-h-none overflow-hidden p-2 shadow-inner">
                <img
                  src={activeItem.url}
                  alt={activeItem.title}
                  className="max-w-full max-h-[70vh] object-contain rounded-xl border border-white/50 shadow-md"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Data Sidebar (Occupies 1 Col) */}
              <div className="p-6 md:p-8 flex flex-col justify-between border-t md:border-t-0 md:border-l border-slate-200/80">
                <div>
                  <div className="flex justify-between items-center mb-6 border-b border-slate-200 pb-4">
                    <span className="font-mono text-xs text-[#ff8e94] tracking-widest uppercase font-bold">
                      {activeItem.category} // FILE DIAG
                    </span>
                    <span className="text-[10px] font-mono text-slate-400 font-bold">
                      SAQIB CORE V.17
                    </span>
                  </div>

                  <h3 className="font-display text-xl md:text-2xl font-black text-slate-800 mb-4 tracking-tight leading-tight">
                    {activeItem.title}
                  </h3>

                  <p className="font-sans text-xs text-slate-600 leading-relaxed neu-inset-sm p-4 rounded-2xl bg-white/30 mb-6">
                    {activeItem.description}
                  </p>

                  <div className="space-y-2.5 border-t border-slate-200 pt-4 font-mono text-[10px] text-slate-400 font-bold">
                    <div className="flex justify-between">
                      <span>PIPELINE ENGINE</span>
                      <span className="text-slate-700 font-bold">DaVinci Resolve / PS Matrix</span>
                    </div>
                    <div className="flex justify-between">
                      <span>RENDERING METHOD</span>
                      <span className="text-slate-700 font-bold">Chromatic Glow Diffuser</span>
                    </div>
                    <div className="flex justify-between">
                      <span>STABLE BITRATE</span>
                      <span className="text-[#ff8e94] font-bold">MAXIMUM BIT (UNCOMPRESSED)</span>
                    </div>
                  </div>
                </div>

                {/* Action buttons inside lightbox */}
                <div className="mt-8 pt-4 border-t border-slate-200 flex gap-3">
                  <a
                    href={activeItem.url}
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 text-center font-mono text-xs neu-btn px-4 py-3 rounded-xl text-slate-700 font-bold flex items-center justify-center gap-1.5"
                  >
                    <span>View CDN</span>
                    <Download className="w-3.5 h-3.5 text-[#ff8e94]" />
                  </a>
                  <button
                    onClick={closeLightbox}
                    className="font-mono text-xs neu-inset-sm px-4 py-3 rounded-xl text-[#ff8e94] font-bold"
                  >
                    Close Dialog
                  </button>
                </div>
              </div>

            </div>
          </div>
        )}

      </motion.div>
    </section>
  );
}

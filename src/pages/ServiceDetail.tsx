import React, { useState, useEffect, useCallback } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle2, ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import CTASection from '../components/CTASection';

interface ServiceDetailProps {
  title: string;
  subtitle: string;
  description: string;
  included: string[];
  forWho: string[];
  whyUs: string;
  gallery?: string[];
  bannerImage?: string;
}

export default function ServiceDetail({ title, subtitle, description, included, forWho, whyUs, gallery, bannerImage }: ServiceDetailProps) {
  const { t } = useLanguage();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const prevSlide = useCallback(() => {
    if (!gallery || gallery.length === 0) return;
    setCurrentIndex((prev) => (prev === 0 ? gallery.length - 1 : prev - 1));
  }, [gallery]);

  const nextSlide = useCallback(() => {
    if (!gallery || gallery.length === 0) return;
    setCurrentIndex((prev) => (prev === gallery.length - 1 ? 0 : prev + 1));
  }, [gallery]);

  // Handle Keyboard Arrows & Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (isFullscreen) {
        if (e.key === 'ArrowLeft') prevSlide();
        if (e.key === 'ArrowRight') nextSlide();
        if (e.key === 'Escape') setIsFullscreen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isFullscreen, prevSlide, nextSlide]);

  // Autoplay function
  useEffect(() => {
    if (isHovered || isFullscreen || !gallery || gallery.length === 0) return;
    const interval = setInterval(() => {
      nextSlide();
    }, 4000); // autoplay transitions every 4 seconds
    return () => clearInterval(interval);
  }, [isHovered, isFullscreen, gallery, nextSlide]);

  return (
    <div>
      <section className="relative min-h-[60vh] flex items-center py-24 text-white overflow-hidden">
        {/* Background Image & Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src={bannerImage || "https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?auto=format&fit=crop&q=80&w=2000"} 
            className="w-full h-full object-cover"
            alt={title}
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-brand-dark/70 backdrop-blur-[2px]"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-bold mb-6"
          >
            {title}
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl md:text-2xl text-slate-200 max-w-3xl mx-auto leading-relaxed"
          >
            {subtitle}
          </motion.p>
        </div>

        {/* Wave Effect */}
        <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-[0] transform translate-y-[1px]">
          <svg className="relative block w-[calc(100%+1.3px)] h-[80px]" data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
            <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V95.8C58.47,105.34,121.53,108.55,172,95.83,222.5,83.1,263.4,67.23,321.39,56.44Z" className="fill-white"></path>
          </svg>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
            <div className="lg:col-span-2 space-y-12">
              <div className="space-y-6">
                <p className="text-slate-600 leading-relaxed text-lg">
                  {description}
                </p>
                <Link to="/contact" className="btn-primary inline-block">
                  {t('cta_estimate')}
                </Link>
              </div>

              <div className="space-y-6">
                <h2 className="text-3xl font-bold text-brand-dark">{t('service_included')}</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {included.map((item, idx) => (
                    <div key={idx} className="flex items-center space-x-3 text-slate-600">
                      <CheckCircle2 className="text-brand-light shrink-0" size={20} />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {gallery && gallery.length > 0 && (
                <div className="space-y-8 pt-8 border-t border-slate-100">
                  <h2 className="text-3xl font-bold text-brand-dark">{t('service_gallery')}</h2>
                  
                  {/* Interactive Carousel */}
                  <div 
                    className="relative max-w-4xl mx-auto select-none"
                    onMouseEnter={() => setIsHovered(true)}
                    onMouseLeave={() => setIsHovered(false)}
                  >
                    <div className="relative aspect-[16/10] md:aspect-[16/9] w-full rounded-3xl overflow-hidden shadow-2xl bg-slate-900 group">
                      {/* Main Active image */}
                      <AnimatePresence mode="wait">
                        <motion.img
                          key={currentIndex}
                          src={gallery[currentIndex]}
                          alt={`${title} gallery ${currentIndex + 1}`}
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.4 }}
                          className="w-full h-full object-cover cursor-zoom-in"
                          onClick={() => setIsFullscreen(true)}
                          referrerPolicy="no-referrer"
                        />
                      </AnimatePresence>

                      {/* Zoom Indicator overlay on hover */}
                      <div 
                        className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center pointer-events-none cursor-pointer"
                      >
                        <div className="bg-white/95 text-brand-dark px-4 py-2 rounded-full shadow-lg font-semibold flex items-center space-x-2 text-sm transform scale-90 group-hover:scale-100 transition-transform duration-300">
                          <Maximize2 size={16} />
                          <span>Clique para ampliar</span>
                        </div>
                      </div>

                      {/* Floating Zoom Button */}
                      <button
                        onClick={() => setIsFullscreen(true)}
                        className="absolute top-4 right-4 z-10 p-3 rounded-full bg-white/80 hover:bg-white text-brand-dark backdrop-blur-sm transition-all shadow-md active:scale-95 cursor-pointer"
                        aria-label="Fullscreen"
                      >
                        <Maximize2 size={18} />
                      </button>

                      {/* Carousel Left Arrow */}
                      <button
                        onClick={prevSlide}
                        className="absolute left-4 top-1/2 -translate-y-1/2 z-10 p-3 rounded-full bg-white/80 hover:bg-white text-brand-dark backdrop-blur-sm transition-all shadow-md hover:scale-105 active:scale-95 opacity-0 group-hover:opacity-100 duration-300 md:block hidden cursor-pointer"
                        aria-label="Previous slide"
                      >
                        <ChevronLeft size={24} />
                      </button>

                      {/* Carousel Right Arrow */}
                      <button
                        onClick={nextSlide}
                        className="absolute right-4 top-1/2 -translate-y-1/2 z-10 p-3 rounded-full bg-white/80 hover:bg-white text-brand-dark backdrop-blur-sm transition-all shadow-md hover:scale-105 active:scale-95 opacity-0 group-hover:opacity-100 duration-300 md:block hidden cursor-pointer"
                        aria-label="Next slide"
                      >
                        <ChevronRight size={24} />
                      </button>

                      {/* Mobile slide swipe controls & labels */}
                      <div className="absolute bottom-4 left-4 z-10 bg-black/50 backdrop-blur-sm text-white text-xs px-3 py-1.5 rounded-full font-mono">
                        {currentIndex + 1} / {gallery.length}
                      </div>
                    </div>

                    {/* Touch Nav Bar below frame (Mobile Arrows & Dots) */}
                    <div className="flex items-center justify-between mt-4 md:hidden">
                      <button
                        onClick={prevSlide}
                        className="p-2 rounded-full border border-slate-200 bg-white shadow-sm active:scale-95 text-brand-dark cursor-pointer"
                      >
                        <ChevronLeft size={20} />
                      </button>
                      <div className="flex space-x-1.5">
                        {gallery.map((_, idx) => (
                          <button
                            key={idx}
                            onClick={() => setCurrentIndex(idx)}
                            className={`h-2 transition-all duration-300 rounded-full cursor-pointer ${
                              currentIndex === idx ? 'w-6 bg-brand-light' : 'w-2 bg-slate-300'
                            }`}
                          />
                        ))}
                      </div>
                      <button
                        onClick={nextSlide}
                        className="p-2 rounded-full border border-slate-200 bg-white shadow-sm active:scale-95 text-brand-dark cursor-pointer"
                      >
                        <ChevronRight size={20} />
                      </button>
                    </div>

                    {/* Desktop Indicators (dots layout centered) */}
                    <div className="hidden md:flex justify-center space-x-2 mt-4">
                      {gallery.map((_, idx) => (
                        <button
                          key={idx}
                          onClick={() => setCurrentIndex(idx)}
                          className={`h-2 transition-all duration-300 rounded-full cursor-pointer ${
                            currentIndex === idx ? 'w-8 bg-brand-light' : 'w-2 bg-slate-300 hover:bg-slate-400'
                          }`}
                          aria-label={`Go to slide ${idx + 1}`}
                        />
                      ))}
                    </div>

                    {/* Active dynamic thumbnails strip */}
                    <div className="mt-6 flex items-center justify-center gap-3 overflow-x-auto py-2 select-none scrollbar-none">
                      {gallery.map((img, idx) => (
                        <button
                          key={idx}
                          onClick={() => setCurrentIndex(idx)}
                          className={`relative shrink-0 w-20 h-14 md:w-24 md:h-16 rounded-xl overflow-hidden border-2 transition-all duration-300 cursor-pointer ${
                            currentIndex === idx 
                              ? 'border-brand-light shadow-md scale-105 ring-2 ring-brand-light/30' 
                              : 'border-transparent opacity-60 hover:opacity-100'
                          }`}
                        >
                          <img 
                            src={img} 
                            alt={`Thumb ${idx + 1}`} 
                            className="w-full h-full object-cover"
                            referrerPolicy="no-referrer"
                          />
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* High Quality Fullscreen Zoom View (Lightbox) */}
                  <AnimatePresence>
                    {isFullscreen && (
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[100] bg-black/95 flex flex-col items-center justify-center p-4 md:p-10 select-none cursor-default"
                        onClick={() => setIsFullscreen(false)}
                      >
                        {/* Close Button overlay */}
                        <button
                          onClick={() => setIsFullscreen(false)}
                          className="absolute top-6 right-6 z-50 p-3 rounded-full bg-black/40 hover:bg-white/10 text-white transition-all transform hover:rotate-90 active:scale-95 cursor-pointer"
                          aria-label="Close fullscreen"
                        >
                          <X size={28} />
                        </button>

                        {/* Prev slide controls inside fullscreen */}
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            prevSlide();
                          }}
                          className="absolute left-4 md:left-10 top-1/2 -translate-y-1/2 z-50 p-4 rounded-full bg-white/5 hover:bg-white/15 text-white backdrop-blur-sm transition-all hover:scale-105 active:scale-95 cursor-pointer"
                        >
                          <ChevronLeft size={32} />
                        </button>

                        {/* Image canvas */}
                        <motion.div 
                          key={currentIndex}
                          initial={{ opacity: 0, scale: 0.95 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.95 }}
                          transition={{ duration: 0.25 }}
                          className="relative max-w-5xl max-h-[80vh] flex items-center justify-center overflow-hidden"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <img 
                            src={gallery[currentIndex]} 
                            alt={`${title} gallery zoom ${currentIndex + 1}`} 
                            className="w-full h-full object-contain max-h-[80vh] rounded-lg shadow-2xl"
                            referrerPolicy="no-referrer"
                          />
                        </motion.div>

                        {/* Next slide controls inside fullscreen */}
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            nextSlide();
                          }}
                          className="absolute right-4 md:right-10 top-1/2 -translate-y-1/2 z-50 p-4 rounded-full bg-white/5 hover:bg-white/15 text-white backdrop-blur-sm transition-all hover:scale-105 active:scale-95 cursor-pointer"
                        >
                          <ChevronRight size={32} />
                        </button>

                        {/* Info Overlay at the bottom */}
                        <div 
                          className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-black/65 backdrop-blur-sm text-white px-4 py-2 rounded-full text-sm font-medium z-50 flex items-center gap-4"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <span>{title}</span>
                          <span className="text-slate-400 font-mono">|</span>
                          <span className="font-mono">{currentIndex + 1} / {gallery.length}</span>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )}
            </div>

            <div className="space-y-8">
              <div className="bg-slate-50 p-8 rounded-3xl space-y-6">
                <h3 className="text-xl font-bold text-brand-dark">{t('service_for_who')}</h3>
                <ul className="space-y-3">
                  {forWho.map((item, idx) => (
                    <li key={idx} className="flex items-start space-x-3 text-sm text-slate-600">
                      <div className="w-1.5 h-1.5 rounded-full bg-brand-light mt-1.5 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-brand-dark p-8 rounded-3xl text-white space-y-4">
                <h3 className="text-xl font-bold">{t('service_why_us')}</h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  {whyUs}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTASection />
    </div>
  );
}

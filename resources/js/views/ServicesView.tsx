import React, { useState, useRef } from 'react';
import { useApp } from '../context/AppContext';
import { motion, AnimatePresence, useScroll, useSpring } from 'motion/react';
import { ScrollReveal, StaggerContainer, StaggerItem } from '../components/ScrollReveal';
import { Footer } from '../components/Footer';
import { SiteIcon } from '../components/SiteIcon';
import { SiteImage } from '../components/SiteImage';
import { getSiteImageSource } from '../siteContent';

// Helper for localizing digits
const formatLocalizedNumber = (num: number, lang: string) => {
  if (lang === 'en') return num.toString();
  const digits = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];
  return num.toString().replace(/\d/g, (x) => digits[parseInt(x)]);
};

// Custom 3D glowing blue line-art SVGs for Services
const BrandIcon3D: React.FC = () => (
  <svg className="w-14 h-14 text-[#00F5D4] drop-shadow-[0_0_15px_rgba(46,230,214,0.4)]" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5">
    <path d="M24 4L6 13L24 22L42 13L24 4Z" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M6 13V35L24 44V22L6 13Z" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M42 13V35L24 44V22L42 13Z" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M24 14L15 18.5L24 23L33 18.5L24 14Z" fill="currentColor" fillOpacity="0.1" />
    <circle cx="24" cy="22" r="3" fill="#00F5D4" className="animate-pulse" />
  </svg>
);

const WebIcon3D: React.FC = () => (
  <svg className="w-14 h-14 text-[#00F5D4] drop-shadow-[0_0_15px_rgba(46,230,214,0.4)]" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5">
    <rect x="4" y="6" width="40" height="32" rx="4" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M4 14H44" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="8" cy="10" r="1.5" fill="currentColor" />
    <circle cx="13" cy="10" r="1.5" fill="currentColor" />
    <circle cx="18" cy="10" r="1.5" fill="currentColor" />
    <path d="M14 24L10 28L14 32" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M34 24L38 28L34 32" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M26 22L22 34" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const SeoIcon3D: React.FC = () => (
  <svg className="w-14 h-14 text-indigo-400 drop-shadow-[0_0_15px_rgba(129,140,248,0.4)]" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5">
    <path d="M8 40V24M20 40V14M32 40V18M44 40V8" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M8 24L20 14L32 18L44 8" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
    <circle cx="44" cy="8" r="3" fill="currentColor" className="animate-ping" />
    <circle cx="44" cy="8" r="2" fill="currentColor" />
  </svg>
);

const AdsIcon3D: React.FC = () => (
  <svg className="w-14 h-14 text-cyan-400 drop-shadow-[0_0_15px_rgba(34,211,238,0.4)]" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5">
    <circle cx="24" cy="24" r="18" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="24" cy="24" r="12" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="24" cy="24" r="6" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M24 2V10M24 38V46M2 24H10M38 24H46" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const SocialIcon3D: React.FC = () => (
  <svg className="w-14 h-14 text-blue-500 drop-shadow-[0_0_15px_rgba(59,130,246,0.4)]" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5">
    <circle cx="24" cy="24" r="7" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="10" cy="12" r="4" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="38" cy="12" r="4" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="10" cy="36" r="4" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="38" cy="36" r="4" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M14 14L20 20M34 14L28 20M14 34L20 28M34 34L28 28" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const ProductionIcon3D: React.FC = () => (
  <svg className="w-14 h-14 text-sky-500 drop-shadow-[0_0_15px_rgba(14,165,233,0.4)]" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5">
    <path d="M8 10H40V34H8V10Z" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M14 10V34M24 10V34M34 10V34" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="3 3" />
    <path d="M8 18H40M8 26H40" strokeLinecap="round" strokeLinejoin="round" />
    <polygon points="20,18 20,26 28,22" fill="currentColor" stroke="currentColor" strokeWidth="1" />
  </svg>
);

const IconMap: { [key: string]: React.FC } = {
  brand: BrandIcon3D,
  web: WebIcon3D,
  seo: SeoIcon3D,
  ads: AdsIcon3D,
  social: SocialIcon3D,
  production: ProductionIcon3D,
};


const SectionDivider: React.FC = () => (
  <div className="relative w-full py-4 flex items-center justify-center bg-[#F8F9FF] dark:bg-[#0B1F3A]">
    <div className="w-full max-w-[1100px] h-[1px] bg-slate-300 dark:bg-white/10 relative">
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-[#0B1F3A] shadow-[0_0_10px_#0B1F3A]" />
    </div>
  </div>
);

export const ServicesView: React.FC = () => {
  const { isRtl, language, openConsultationModal, pageContent, t } = useApp();
  const servicesDraft = pageContent.services;
  
  const curContent = t.servicesPage;

  const [activeTabIdx, setActiveTabIdx] = useState(0);
  const activeService = curContent.servicesList[activeTabIdx];
  const ActiveIcon = IconMap[activeService.id] || BrandIcon3D;

  const stepsTimelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: stepsScrollY } = useScroll({
    target: stepsTimelineRef,
    offset: ["start center", "end center"]
  });
  const stepsScaleY = useSpring(stepsScrollY, { stiffness: 100, damping: 30, restDelta: 0.001 });

  const portfolioCarouselRef = useRef<HTMLDivElement>(null);
  const scrollPortfolio = (direction: 'left' | 'right') => {
    if (portfolioCarouselRef.current) {
      const cardWidth = 360;
      portfolioCarouselRef.current.scrollBy({
        left: direction === 'left' ? -cardWidth : cardWidth,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="flex flex-col w-full bg-[#F8F9FF] dark:bg-[#0B1F3A] text-[#44474E] dark:text-[#9CA3AF] selection:bg-[#00F5D4] selection:text-[#0B1F3A] transition-colors duration-300 pt-20">
      
      {/* 1. SERVICES TABS SECTION ("Our Services") */}
      <section className="relative w-full py-24 sm:py-32 px-6 lg:px-12 bg-[#EFF4FF] dark:bg-[#0D2645]">
        
        <div className="absolute top-0 right-1/4 w-[350px] h-[350px] bg-blue-500/10 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-12 left-1/4 w-[280px] h-[280px] bg-[#0B1F3A]/10 rounded-full blur-[120px] pointer-events-none" />

        <div className="max-w-[1200px] mx-auto">
          
          <ScrollReveal variant="fade-up" className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-4">
            <div className="flex items-center gap-2 mb-2 md:mb-0">
              <span className="w-2.5 h-2.5 rounded-full bg-[#0B1F3A] dark:bg-[#00F5D4] shadow-[0_0_8px_#0B1F3A] dark:shadow-[0_0_8px_#00F5D4]" />
              <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#0B1F3A] dark:text-[#00F5D4]">
                {curContent.ourServices}
              </span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-black text-[#0B1F3A] dark:text-white tracking-tight leading-tight max-w-2xl text-wrap">
              {language === 'en' && servicesDraft?.title ? servicesDraft.title : curContent.introTitle}
            </h1>
          </ScrollReveal>

          {servicesDraft && (servicesDraft.imageUrl || (language === 'en' && servicesDraft.description)) && (
            <div className={`mb-10 flex flex-col gap-5 rounded-3xl border border-[#DCE9FF] bg-white/70 p-5 dark:border-white/10 dark:bg-[#0B1F3A]/60 sm:flex-row sm:items-center ${isRtl ? 'text-right' : 'text-left'}`}>
              {servicesDraft.imageUrl && <SiteImage src={servicesDraft.imageUrl} alt={servicesDraft.title} className="h-36 w-full rounded-2xl object-cover sm:w-56" />}
              {language === 'en' && servicesDraft.description && <p className="text-sm leading-7 text-slate-600 dark:text-slate-300">{servicesDraft.description}</p>}
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            
            {/* LEFT COLUMN */}
            <div className="lg:col-span-5 flex flex-col relative bg-white/60 dark:bg-[#0B1F3A]/60 backdrop-blur-md rounded-3xl border border-[#DCE9FF] dark:border-white/5 p-6 shadow-xl">
              
              <div className="hidden md:block relative pl-6 dir-rtl:pl-0 dir-rtl:pr-6 max-h-[460px] overflow-y-auto scrollbar-none pr-2">
                <div className="absolute left-[3px] dir-rtl:left-auto dir-rtl:right-[3px] top-0 bottom-0 w-[2px] bg-slate-200 dark:bg-slate-700/60" />
                
                <div 
                  className="absolute left-[3px] dir-rtl:left-auto dir-rtl:right-[3px] w-[2px] bg-[#00F5D4] shadow-[0_0_10px_#00F5D4] transition-all duration-300"
                  style={{
                    height: '56px',
                    transform: `translateY(${activeTabIdx * 76 + 10}px)`
                  }}
                />

                <div className="space-y-4">
                  {curContent.servicesList.map((service, index) => {
                    const isActive = activeTabIdx === index;
                    return (
                      <button
                        key={service.id}
                        onClick={() => setActiveTabIdx(index)}
                        className={`w-full text-left dir-rtl:text-right p-4 rounded-xl transition-all duration-300 flex items-center gap-4 cursor-pointer relative group ${
                          isActive
                            ? 'bg-white dark:bg-[#0D2645] border border-[#DCE9FF] dark:border-white/10 text-[#0B1F3A] dark:text-white font-extrabold shadow-md scale-[1.01]'
                            : 'bg-transparent text-slate-600 dark:text-slate-400 hover:text-[#0B1F3A] dark:hover:text-white hover:bg-white/40 dark:hover:bg-white/5'
                        }`}
                        style={{ height: '64px' }}
                      >
                        <span className={`text-xs font-mono font-bold transition-colors ${isActive ? 'text-[#00F5D4]' : 'text-slate-500'}`}>
                          {service.number}
                        </span>
                        <span className="text-sm font-bold tracking-tight truncate">
                          {service.name}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Mobile version */}
              <div className="block md:hidden overflow-x-auto whitespace-nowrap scrollbar-none pb-2 -mx-2 px-2 flex gap-2">
                {curContent.servicesList.map((service, index) => {
                  const isActive = activeTabIdx === index;
                  return (
                    <button
                      key={service.id}
                      onClick={() => setActiveTabIdx(index)}
                      className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-extrabold transition-all border shrink-0 ${
                        isActive
                          ? 'bg-[#0B1F3A] dark:bg-[#00F5D4] text-white dark:text-[#0B1F3A] border-transparent shadow-lg'
                          : 'bg-white dark:bg-[#0B1F3A] text-slate-600 dark:text-slate-400 border-[#DCE9FF] dark:border-white/10 hover:bg-slate-50 dark:hover:bg-white/5 hover:text-[#0B1F3A] dark:hover:text-white'
                      }`}
                    >
                      <span className="font-mono">{service.number}</span>
                      <span>{service.name}</span>
                    </button>
                  );
                })}
              </div>

            </div>

            {/* RIGHT COLUMN */}
            <div className="lg:col-span-7 flex flex-col justify-between">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTabIdx}
                  initial={{ opacity: 0, x: isRtl ? -20 : 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: isRtl ? 20 : -20 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  className="bg-white dark:bg-[#0B1F3A] border border-[#DCE9FF] dark:border-[#22304A] rounded-3xl p-8 sm:p-10 flex flex-col justify-between h-full relative overflow-hidden group shadow-2xl"
                >
                  
                  <div className="absolute -top-12 -left-12 w-48 h-48 bg-[#00F5D4]/10 rounded-full blur-3xl pointer-events-none" />
                  
                  <div className="space-y-8 relative z-10">
                    
                    <div className="flex items-center justify-between">
                      <div className="p-4 bg-slate-50 dark:bg-white/5 border border-[#DCE9FF] dark:border-white/10 rounded-2xl flex items-center justify-center text-[#00F5D4]">
                        <ActiveIcon />
                      </div>
                      <span className="text-[10px] font-mono tracking-widest text-slate-500 uppercase">
                        {curContent.tagline}
                      </span>
                    </div>

                    <div>
                      <h3 className="text-xl sm:text-2xl font-black text-[#0B1F3A] dark:text-white mb-4">
                        {activeService.name}
                      </h3>
                      <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed font-light">
                        <strong className="font-black text-[#0B1F3A] dark:text-white">{activeService.boldPhrase}</strong> {activeService.desc}
                      </p>
                    </div>

                    <div className="pt-6 border-t border-slate-200 dark:border-white/5">
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-xs text-slate-600 dark:text-slate-400">
                        {activeService.tags.map((tag, idx) => (
                          <React.Fragment key={tag}>
                            {idx > 0 && (
                              <span className="text-[#00F5D4] opacity-80 font-black text-[10px]">✦</span>
                            )}
                            <span className="font-bold tracking-wide hover:text-[#0B1F3A] dark:hover:text-white transition-colors">{tag}</span>
                          </React.Fragment>
                        ))}
                      </div>
                    </div>

                  </div>

                  <div className="mt-8 pt-6 border-t border-slate-200 dark:border-white/5 flex items-center justify-between relative z-10">
                    <button
                      onClick={openConsultationModal}
                      className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#0B1F3A] dark:bg-[#00F5D4] hover:bg-[#172B52] dark:hover:bg-[#00F5D4] text-white dark:text-[#0B1F3A] font-extrabold text-xs transition duration-300 shadow-lg cursor-pointer transform hover:scale-[1.02] active:scale-[0.98]"
                    >
                      <SiteIcon name="arrow_outward" className="text-[10px] bg-white/20 rounded-full p-1 font-black" />
                      <span>{curContent.readMore}</span>
                    </button>
                    
                    <span className="text-xs font-mono text-slate-500 font-extrabold">
                      {formatLocalizedNumber(activeTabIdx + 1, language)} / {formatLocalizedNumber(6, language)}
                    </span>
                  </div>

                </motion.div>
              </AnimatePresence>
            </div>

          </div>

        </div>
      </section>

      <SectionDivider />

      {/* 2. STEPS SECTION */}
      <section className="relative w-full py-28 px-6 lg:px-12 bg-[#F8F9FF] dark:bg-[#0B1F3A]">
        
        <div className="absolute top-1/4 left-10 w-[200px] h-[200px] bg-[#0B1F3A]/5 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-[1200px] mx-auto flex flex-col items-center">
          
          <ScrollReveal variant="fade-up" className="text-center max-w-2xl mb-20">
            <div className="flex items-center justify-center gap-2 mb-4">
              <span className="w-2.5 h-2.5 rounded-full bg-[#0B1F3A] dark:bg-[#00F5D4] shadow-[0_0_8px_#0B1F3A] dark:shadow-[0_0_8px_#00F5D4]" />
              <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#0B1F3A] dark:text-[#00F5D4]">
                {curContent.stepsEyebrow}
              </span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-black text-[#0B1F3A] dark:text-white tracking-tight mb-4">
              {curContent.stepsTitle}
            </h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400">
              {curContent.stepsSubtitle}
            </p>
          </ScrollReveal>

          <div ref={stepsTimelineRef} className="relative w-full max-w-4xl py-4 flex flex-col items-center">
            
            <div className="absolute left-8 md:left-1/2 -translate-x-1/2 top-8 bottom-8 w-[2px] bg-slate-200 dark:bg-slate-700/60 rounded-full z-0" />

            <motion.div
              style={{ scaleY: stepsScaleY, originY: 0 }}
              className="absolute left-8 md:left-1/2 -translate-x-1/2 top-8 bottom-8 w-[2px] bg-gradient-to-b from-[#0B1F3A] via-[#00F5D4] to-[#0B1F3A] shadow-[0_0_12px_#0B1F3A] rounded-full z-0 origin-top"
            />

            <div className="w-full space-y-16 relative z-10">
              {curContent.steps.map((stepItem, index) => {
                const isLeft = index % 2 === 1;

                return (
                  <div key={stepItem.step} className="relative w-full grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                    
                    {isLeft ? (
                      <div className="md:pr-14 md:text-right hidden md:block" />
                    ) : null}

                    <div className={`${isLeft ? 'order-2 md:order-1' : 'order-2 md:pr-14 md:text-right'} pl-16 md:pl-0`}>
                      <ScrollReveal 
                        variant={isLeft ? "fade-right" : "fade-left"}
                        className="group"
                      >
                        <motion.div
                          whileInView={{ borderColor: "#00BFA5", boxShadow: "0 0 25px rgba(0, 191, 165, 0.12)" }}
                          viewport={{ once: false, amount: 0.6 }}
                          transition={{ duration: 0.4 }}
                          className="bg-white dark:bg-[#0B1F3A] border border-[#DCE9FF] dark:border-white/10 p-6 sm:p-8 rounded-3xl relative transition-colors duration-300 shadow-xl"
                        >
                          <div className={`absolute top-4 ${isRtl ? 'left-4' : 'right-4'} bg-slate-100 dark:bg-[#00F5D4]/10 text-[10px] font-extrabold px-3 py-1 rounded-full text-[#0B1F3A] dark:text-[#00F5D4] border border-[#0B1F3A]/20 dark:border-[#00F5D4]/20 shadow-sm uppercase`}>
                            {stepItem.duration}
                          </div>

                          <span className="text-[10px] font-mono font-black text-[#0B1F3A] dark:text-[#00F5D4] tracking-wider block mb-2">
                            {stepItem.stepNum} {stepItem.phase}
                          </span>
                          
                          <h3 className="text-base sm:text-lg font-black text-[#0B1F3A] dark:text-white mb-2 group-hover:text-[#0B1F3A] dark:group-hover:text-[#00F5D4] transition-colors">
                            {stepItem.subtitle}
                          </h3>
                          
                          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-light">
                            {stepItem.desc}
                          </p>
                        </motion.div>
                      </ScrollReveal>
                    </div>

                    <div className="absolute left-8 md:left-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-white dark:bg-[#0B1F3A] border-2 border-[#0B1F3A] text-white font-mono text-xs flex items-center justify-center font-black z-20 shadow-lg">
                      <motion.div
                        whileInView={{ backgroundColor: "#0B1F3A", scale: 1.1, boxShadow: "0 0 12px #0B1F3A" }}
                        viewport={{ once: false, amount: 0.5 }}
                        className="w-4 h-4 rounded-full bg-[#0B1F3A]"
                      />
                    </div>

                    {!isLeft ? (
                      <div className="md:pl-14 hidden md:block" />
                    ) : null}

                  </div>
                );
              })}
            </div>

          </div>

        </div>
      </section>

      <SectionDivider />

      {/* 3. PORTFOLIO SHOWCASE */}
      <section className="relative w-full py-28 px-6 lg:px-12 bg-[#EFF4FF] dark:bg-[#0D2645]">
        
        <div className="max-w-[1200px] mx-auto">
          
          <ScrollReveal variant="fade-up" className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div className="max-w-2xl">
              <div className="flex items-center gap-2 mb-4">
                <span className="w-2.5 h-2.5 rounded-full bg-[#0B1F3A] dark:bg-[#00F5D4] shadow-[0_0_8px_#0B1F3A] dark:shadow-[0_0_8px_#00F5D4]" />
                <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#0B1F3A] dark:text-[#00F5D4]">
                  {curContent.portfolioEyebrow}
                </span>
              </div>
              <h2 className="text-3xl sm:text-5xl font-black text-[#0B1F3A] dark:text-white tracking-tight mb-4">
                {curContent.portfolioTitle}
              </h2>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 max-w-lg">
                {curContent.portfolioDesc}
              </p>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={() => scrollPortfolio('left')}
                className="w-12 h-12 rounded-full border border-slate-300 dark:border-white/10 hover:border-[#0B1F3A] hover:text-[#0B1F3A] bg-white dark:bg-[#0B1F3A] text-[#0B1F3A] dark:text-white flex items-center justify-center transition-all cursor-pointer shadow-md transform active:scale-95"
                aria-label="Scroll left"
              >
                <SiteIcon name={isRtl ? 'arrow_forward' : 'arrow_back'} className="text-lg" />
              </button>
              <button
                onClick={() => scrollPortfolio('right')}
                className="w-12 h-12 rounded-full border border-slate-300 dark:border-white/10 hover:border-[#0B1F3A] hover:text-[#0B1F3A] bg-white dark:bg-[#0B1F3A] text-[#0B1F3A] dark:text-white flex items-center justify-center transition-all cursor-pointer shadow-md transform active:scale-95"
                aria-label="Scroll right"
              >
                <SiteIcon name={isRtl ? 'arrow_back' : 'arrow_forward'} className="text-lg" />
              </button>
            </div>
          </ScrollReveal>

          <div 
            ref={portfolioCarouselRef}
            className="flex overflow-x-auto gap-6 snap-x snap-mandatory pb-12 -mx-4 px-4 scrollbar-none select-none cursor-grab active:cursor-grabbing"
            style={{ scrollBehavior: 'smooth' }}
          >
            {curContent.portfolioCases.map((project, idx) => (
              <div 
                key={idx}
                className="w-[320px] sm:w-[360px] shrink-0 snap-start bg-white dark:bg-[#0B1F3A] border border-[#DCE9FF] dark:border-white/10 rounded-3xl overflow-hidden flex flex-col justify-between group shadow-xl transition duration-300"
              >
                <div className="h-52 w-full relative overflow-hidden bg-slate-200 dark:bg-slate-900">
                  <SiteImage
                    src={getSiteImageSource(project.img)}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  
                  <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-md px-2.5 py-1 rounded text-[9px] font-mono tracking-widest text-white/80 uppercase pointer-events-none select-none border border-white/10">
                    {project.watermark}
                  </div>

                  <div className={`absolute bottom-4 ${isRtl ? 'left-4' : 'right-4'} bg-[#0B1F3A] text-white text-[10px] font-extrabold px-3 py-1 rounded-full uppercase shadow-md`}>
                    {project.badge}
                  </div>
                </div>

                <div className="p-6 flex flex-col justify-between flex-grow">
                  <div>
                    <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400 font-extrabold block mb-1">
                      {project.subtitle}
                    </span>
                    <h3 className="text-lg sm:text-xl font-black text-[#0B1F3A] dark:text-white mb-4 group-hover:text-[#0B1F3A] dark:group-hover:text-[#00F5D4] transition-colors">
                      {project.title}
                    </h3>
                    
                    <div className="flex flex-wrap items-center gap-x-2 text-[11px] text-slate-600 dark:text-slate-400 mb-6">
                      {project.tags.map((tag, tIdx) => (
                        <React.Fragment key={tag}>
                          {tIdx > 0 && <span className="text-slate-400">·</span>}
                          <span>{tag}</span>
                        </React.Fragment>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-slate-200 dark:border-white/5 flex items-center justify-between">
                    <button
                      onClick={openConsultationModal}
                      className="inline-flex items-center gap-2 text-xs font-black text-[#0B1F3A] dark:text-[#00F5D4] hover:underline cursor-pointer group/btn"
                    >
                      <span>{curContent.portfolioCaseBtn}</span>
                      <SiteIcon name={isRtl ? 'arrow_back' : 'arrow_forward'} className="text-xs group-hover/btn:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </div>

              </div>
            ))}
          </div>

        </div>
      </section>

      <SectionDivider />

      {/* 4. LATEST INSIGHTS */}
      <section className="relative w-full py-28 px-6 lg:px-12 bg-[#F8F9FF] dark:bg-[#0B1F3A]">
        
        <div className="max-w-[1200px] mx-auto">
          
          <ScrollReveal variant="fade-up" className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <span className="w-2.5 h-2.5 rounded-full bg-[#0B1F3A] dark:bg-[#00F5D4] shadow-[0_0_8px_#0B1F3A] dark:shadow-[0_0_8px_#00F5D4]" />
                <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#0B1F3A] dark:text-[#00F5D4]">
                  {curContent.insightsEyebrow}
                </span>
              </div>
              <h2 className="text-3xl sm:text-5xl font-black text-[#0B1F3A] dark:text-white tracking-tight">
                {curContent.insightsTitle}
              </h2>
            </div>

            <button
              onClick={openConsultationModal}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white dark:bg-[#0B1F3A] border border-slate-300 dark:border-white/10 hover:border-[#0B1F3A] hover:text-[#0B1F3A] text-[#0B1F3A] dark:text-white font-extrabold text-xs transition self-start md:self-auto shadow-md"
            >
              <span>{curContent.viewAllBtn}</span>
              <SiteIcon name="arrow_outward" className="text-xs" />
            </button>
          </ScrollReveal>

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {curContent.insightsList.map((article, idx) => (
              <StaggerItem 
                key={idx}
                className="rounded-3xl bg-white dark:bg-[#0B1F3A] border border-[#DCE9FF] dark:border-white/10 overflow-hidden flex flex-col justify-between group shadow-xl transition duration-300"
              >
                <div>
                  <div className="h-48 w-full relative overflow-hidden bg-slate-200 dark:bg-neutral-900">
                    <SiteImage
                      src={getSiteImageSource(article.img)}
                      alt={article.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      referrerPolicy="no-referrer"
                    />
                    
                    <span className="absolute top-4 left-4 bg-black/60 backdrop-blur-md text-[9px] font-mono font-black text-[#0B1F3A] tracking-wider px-2.5 py-1 rounded-md uppercase border border-white/5">
                      {article.category}
                    </span>
                  </div>

                  <div className="p-6">
                    <span className="text-[10px] font-mono text-slate-500 dark:text-slate-400 font-extrabold block mb-2">
                      {article.date}
                    </span>
                    <h3 className="text-base sm:text-lg font-black text-[#0B1F3A] dark:text-white mb-3 leading-snug group-hover:text-[#0B1F3A] dark:group-hover:text-[#00F5D4] transition-colors">
                      {article.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-light line-clamp-3">
                      {article.excerpt}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-2">
                  <button
                    onClick={openConsultationModal}
                    className="inline-flex items-center gap-2 text-xs font-black text-slate-600 dark:text-slate-300 hover:text-[#0B1F3A] dark:hover:text-[#00F5D4] transition-colors cursor-pointer group/item"
                  >
                    <span>{curContent.readMore}</span>
                    <SiteIcon name="arrow_outward" className="text-sm transform transition-transform group-hover/item:rotate-45 text-[#0B1F3A] dark:text-[#00F5D4]" />
                  </button>
                </div>

              </StaggerItem>
            ))}
          </StaggerContainer>

        </div>
      </section>

      <Footer />

    </div>
  );
};

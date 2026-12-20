import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { motion, AnimatePresence } from 'motion/react';
import { ScrollReveal, StaggerContainer, StaggerItem } from '../components/ScrollReveal';
import { Footer } from '../components/Footer';
import { SiteIcon } from '../components/SiteIcon';
import { SiteImage } from '../components/SiteImage';
import { getSiteImageSource } from '../siteContent';

export const GalleryView: React.FC = () => {
  const { language, isRtl, openConsultationModal, pageContent, t } = useApp();
  const galleryDraft = pageContent.gallery;
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const content = t.galleryPage;

  const curContent = content;

  const filteredProducts = curContent.products.filter(item => {
    const matchesCat = selectedCategory === 'all' || item.category === selectedCategory;
    const matchesQuery = item.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         item.desc.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         item.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCat && matchesQuery;
  });

  return (
    <div className="flex flex-col w-full bg-[#F8F9FF] dark:bg-[#0A1224] text-[#44474E] dark:text-[#9CA3AF] selection:bg-[#2EE6D6] selection:text-[#0F2040] transition-colors duration-300 pt-20">
      
      {/* HERO SECTION */}
      <section className="relative w-full py-20 px-6 lg:px-12 bg-[#EFF4FF] dark:bg-[#0F1A30]">
        <div className="absolute top-0 right-1/4 w-[350px] h-[350px] bg-[#2EE6D6]/10 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-0 left-1/4 w-[280px] h-[280px] bg-[#00BFA5]/10 dark:bg-[#00F5D4]/10 rounded-full blur-[120px] pointer-events-none" />

        <div className="max-w-[1200px] mx-auto text-center relative z-10">
          <ScrollReveal variant="fade-up">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 shadow-sm mb-6">
              <span className="w-2.5 h-2.5 rounded-full bg-[#00BFA5] dark:bg-[#00F5D4] shadow-[0_0_8px_#00BFA5] dark:shadow-[0_0_8px_#00F5D4]" />
              <span className="text-xs font-extrabold uppercase tracking-widest text-[#087A6D] dark:text-[#00F5D4]">
                {curContent.badge}
              </span>
            </div>
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-[#0D1C2E] dark:text-white tracking-tight leading-tight max-w-3xl mx-auto mb-6">
              {language === 'en' && galleryDraft?.title ? galleryDraft.title : curContent.title}
            </h1>
            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto leading-relaxed font-light mb-10">
              {language === 'en' ? galleryDraft?.description || curContent.subtitle : curContent.subtitle}
            </p>

            {galleryDraft?.imageUrl && <SiteImage src={galleryDraft.imageUrl} alt={galleryDraft.title} className="mx-auto mb-10 h-40 w-full max-w-xl rounded-2xl object-cover shadow-xl" />}

            {/* SEARCH INPUT */}
            <div className="max-w-xl mx-auto relative">
              <SiteIcon name="search" className="absolute inset-y-0 left-0 ml-4 my-auto text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={curContent.searchPlaceholder}
                className="w-full pl-11 pr-4 py-4 rounded-full bg-white dark:bg-[#111C33] border border-slate-200 dark:border-white/10 text-sm text-[#0D1C2E] dark:text-white placeholder-slate-400 shadow-lg focus:outline-none focus:border-[#2EE6D6] transition-all"
              />
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* CATEGORY TABS & PRODUCTS GRID */}
      <section className="relative w-full py-20 px-6 lg:px-12 bg-[#F8F9FF] dark:bg-[#0A1224]">
        <div className="max-w-[1200px] mx-auto">
          
          {/* CATEGORIES */}
          <div className="flex flex-wrap items-center justify-center gap-3 mb-16">
            {curContent.categories.map((cat) => {
              const isActive = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-5 py-2.5 rounded-full text-xs font-extrabold transition-all duration-300 cursor-pointer ${
                    isActive
                      ? 'bg-[#0F2040] dark:bg-[#2EE6D6] text-white dark:text-[#0F2040] shadow-lg scale-105'
                      : 'bg-white dark:bg-[#111C33] text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-white/10 hover:border-[#2EE6D6]'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          {/* PRODUCTS GRID */}
          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProducts.map((product) => (
              <StaggerItem
                key={product.id}
                className="bg-white dark:bg-[#111C33] border border-slate-200 dark:border-white/10 rounded-3xl overflow-hidden flex flex-col justify-between group shadow-xl hover:shadow-2xl transition duration-500"
              >
                <div>
                  <div className="h-56 w-full relative overflow-hidden bg-slate-200 dark:bg-slate-900">
                    <SiteImage
                      src={getSiteImageSource(product.img)}
                      alt={product.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-mono tracking-widest text-white/90 uppercase border border-white/10">
                      {product.subtitle}
                    </div>
                    <div className={`absolute bottom-4 ${isRtl ? 'left-4' : 'right-4'} bg-[#00BFA5] dark:bg-[#00F5D4] text-[#0B1F3A] text-[10px] font-extrabold px-3 py-1 rounded-full uppercase shadow-md`}>
                      {product.badge}
                    </div>
                  </div>

                  <div className="p-6">
                    <h3 className="text-lg sm:text-xl font-black text-[#0D1C2E] dark:text-white mb-2 group-hover:text-[#087A6D] dark:group-hover:text-[#00F5D4] transition-colors">
                      {product.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-light mb-6">
                      {product.desc}
                    </p>

                    <div className="flex flex-wrap gap-2 text-[11px] text-slate-600 dark:text-slate-400 mb-6">
                      {product.tags.map((tag, tIdx) => (
                        <span key={tIdx} className="px-2.5 py-1 bg-slate-100 dark:bg-white/5 rounded-md font-mono text-[10px] border border-slate-200 dark:border-white/5">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-2 border-t border-slate-100 dark:border-white/5 flex items-center justify-between">
                  <button
                    onClick={openConsultationModal}
                    className="inline-flex items-center gap-2 text-xs font-black text-[#087A6D] dark:text-[#00F5D4] hover:underline cursor-pointer group/btn"
                  >
                    <span>{language === 'prs' ? 'استعلام قیمت و مشاوره' : language === 'pus' ? 'مشوره او قیمت' : 'Request Demo / Pricing'}</span>
                    <SiteIcon name={isRtl ? 'arrow_back' : 'arrow_forward'} className="text-xs group-hover/btn:translate-x-1 transition-transform" />
                  </button>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>

          {filteredProducts.length === 0 && (
            <div className="text-center py-20">
              <p className="text-slate-500 font-bold text-base">
                {language === 'prs' ? 'موردی یافت نشد.' : language === 'pus' ? 'هیڅ شی ونه موندل شو.' : 'No products found matching your search.'}
              </p>
            </div>
          )}

        </div>
      </section>

      {/* CALL TO ACTION BANNER */}
      <section className="relative w-full py-24 px-6 lg:px-12 bg-[#EFF4FF] dark:bg-[#0F1A30] border-t border-slate-200 dark:border-white/10 text-center">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl sm:text-4xl font-black text-[#0D1C2E] dark:text-white mb-4">
            {curContent.ctaTitle}
          </h2>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 mb-8 font-light">
            {curContent.ctaDesc}
          </p>
          <button
            onClick={openConsultationModal}
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-[#0F2040] dark:bg-[#2EE6D6] text-white dark:text-[#0F2040] font-black text-sm shadow-xl hover:scale-105 transition-all cursor-pointer"
          >
            <SiteIcon name="arrow_outward" className="text-sm" />
            <span>{curContent.ctaBtn}</span>
          </button>
        </div>
      </section>

      <Footer />
    </div>
  );
};

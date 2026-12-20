import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { motion, AnimatePresence } from 'motion/react';
import { ScrollReveal } from '../components/ScrollReveal';
import { Link } from 'react-router-dom';
import logoImg from '../assets/images/logo.jpg';
import { Footer } from '../components/Footer';
import { SiteIcon } from '../components/SiteIcon';
import { SiteImage } from '../components/SiteImage';
import { publicContentApi } from '../API';

// Helper for localizing digits based on language
const formatLocalizedDigits = (text: string, lang: string) => {
  if (lang === 'en') return text;
  const digits = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];
  return text.replace(/\d/g, (x) => digits[parseInt(x)]);
};



export const FaqsView: React.FC = () => {
  const { language, isRtl, openConsultationModal, pageContent, t } = useApp();
  const faqsDraft = pageContent.faqs;
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const [leadForm, setLeadForm] = useState({ fullName: '', email: '', message: '', newsletter: false });
  const [leadSubmitted, setLeadSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionError, setSubmissionError] = useState<string | null>(null);

  const faqItems = [
    { id: '01', q: t.faqs.q1, a: t.faqs.a1 },
    { id: '02', q: t.faqs.q2, a: t.faqs.a2 },
    { id: '03', q: t.faqs.q3, a: t.faqs.a3 },
    { id: '04', q: t.faqs.q4, a: t.faqs.a4 },
    { id: '05', q: t.faqs.q5, a: t.faqs.a5 },
    { id: '06', q: t.faqs.q6, a: t.faqs.a6 },
    { id: '07', q: t.faqs.q7, a: t.faqs.a7 },
    { id: '08', q: t.faqs.q8, a: t.faqs.a8 },
  ].map((item) => ({
    ...item,
    q: item.q.replace(/^[0-9۰-۹]+\.\s*/, ''),
  }));
  const currentT = {
    metaTitle: `${t.faqs.title} | Hamrah Tech`,
    badgeResponse: t.faqs.formResponseTime,
    formTitle: t.faqs.formTitle,
    fieldName: t.faqs.namePlaceholder,
    fieldEmail: t.faqs.emailPlaceholder,
    fieldMessage: t.faqs.messagePlaceholder,
    subscribeNews: t.faqs.subscribeNews,
    submitNow: t.faqs.submitNow,
    successMsg: t.contact.submissionSuccess,
    ctaTitle: t.faqs.ctaTitle,
    ctaBtn: t.faqs.ctaButton,
    faqEyebrow: t.faqs.badge,
    faqTitle: t.faqs.title,
    faqItems,
  };

  useEffect(() => {
    document.title = currentT.metaTitle;
  }, [currentT.metaTitle]);

  const handleLeadSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmissionError(null);
    try {
      await publicContentApi.submitContact({
        name: leadForm.fullName,
        email: leadForm.email,
        message: leadForm.message,
        subscribe_newsletter: leadForm.newsletter,
      });
      setLeadSubmitted(true);
      setTimeout(() => {
        setLeadSubmitted(false);
        setLeadForm({ fullName: '', email: '', message: '', newsletter: false });
      }, 4500);
    } catch (error) {
      console.error('Unable to submit the FAQ contact form to the backend.', error);
      setSubmissionError(t.contact.submissionError);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex flex-col w-full min-h-screen bg-[#F8F9FF] dark:bg-[#0A1224] text-[#44474E] dark:text-[#9CA3AF] selection:bg-[#2EE6D6] selection:text-[#0F2040] transition-colors duration-300 pt-20">
      
      {/* 1. HERO SPACE */}
      <div className="relative w-full h-[72px] sm:h-[88px] md:h-[104px] overflow-hidden bg-gradient-to-b from-[#EFF4FF] dark:from-[#0F1A30] to-[#F8F9FF] dark:to-[#0A1224] flex items-center justify-center">
        {faqsDraft?.imageUrl && <SiteImage src={faqsDraft.imageUrl} alt="" className="absolute inset-0 h-full w-full object-cover opacity-20" />}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[250px] bg-gradient-to-tr from-[#00BFA5]/10 dark:from-[#00F5D4]/10 to-[#2EE6D6]/10 rounded-full blur-[140px] animate-pulse" />
      </div>

      {/* 2. MAIN TWO-COLUMN LAYOUT SECTION */}
      <section className="w-full pb-24 px-4 sm:px-6 md:px-8 lg:px-12 max-w-[1400px] mx-auto z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          
          {/* LEFT COLUMN: STICKY CONTACT FORM CARD */}
          <div className="lg:col-span-5 w-full lg:sticky lg:top-32 self-start">
            <ScrollReveal variant="fade-up">
              <div className="w-full max-w-[620px] mx-auto bg-white dark:bg-[#111C33] border border-[#DCE9FF] dark:border-white/10 rounded-3xl p-6 sm:p-9 md:p-10 shadow-2xl relative overflow-hidden group">
                
                <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#00BFA5]/10 dark:bg-[#00F5D4]/10 border border-[#00BFA5]/20 dark:border-[#00F5D4]/20 text-[#087A6D] dark:text-[#00F5D4] text-xs font-bold mb-6">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#00BFA5] dark:bg-[#00F5D4] animate-pulse" />
                  <span>{currentT.badgeResponse}</span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-black text-[#0D1C2E] dark:text-white tracking-tight leading-tight mb-8">
                  {currentT.formTitle}
                </h3>

                {leadSubmitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="p-6 rounded-2xl bg-[#00BFA5]/10 dark:bg-[#00F5D4]/10 border border-[#00BFA5]/30 dark:border-[#00F5D4]/30 text-center text-[#087A6D] dark:text-[#00F5D4] text-sm font-extrabold"
                  >
                    {currentT.successMsg}
                  </motion.div>
                ) : (
                  <form onSubmit={handleLeadSubmit} className="space-y-7">
                    
                    <div className="relative group/input">
                      <input
                        type="text"
                        required
                        value={leadForm.fullName}
                        onChange={(e) => setLeadForm({ ...leadForm, fullName: e.target.value })}
                        placeholder=" "
                        className="w-full bg-transparent border-b border-slate-300 dark:border-white/10 py-3 text-sm text-[#0D1C2E] dark:text-white focus:outline-none focus:border-[#00BFA5] dark:focus:border-[#00F5D4] transition-colors duration-300 peer"
                      />
                      <label className="absolute top-3 left-0 text-xs text-slate-500 dark:text-slate-300 tracking-wider uppercase pointer-events-none transition-all duration-300 peer-placeholder-shown:text-sm peer-placeholder-shown:top-3 peer-focus:top-[-12px] peer-focus:text-xs peer-focus:text-[#087A6D] dark:peer-focus:text-[#00F5D4] peer-[:not(:placeholder-shown)]:top-[-12px] peer-[:not(:placeholder-shown)]:text-xs">
                        {currentT.fieldName}
                      </label>
                    </div>

                    <div className="relative group/input">
                      <input
                        type="email"
                        required
                        value={leadForm.email}
                        onChange={(e) => setLeadForm({ ...leadForm, email: e.target.value })}
                        placeholder=" "
                        className="w-full bg-transparent border-b border-slate-300 dark:border-white/10 py-3 text-sm text-[#0D1C2E] dark:text-white focus:outline-none focus:border-[#00BFA5] dark:focus:border-[#00F5D4] transition-colors duration-300 peer"
                      />
                      <label className="absolute top-3 left-0 text-xs text-slate-500 dark:text-slate-300 tracking-wider uppercase pointer-events-none transition-all duration-300 peer-placeholder-shown:text-sm peer-placeholder-shown:top-3 peer-focus:top-[-12px] peer-focus:text-xs peer-focus:text-[#087A6D] dark:peer-focus:text-[#00F5D4] peer-[:not(:placeholder-shown)]:top-[-12px] peer-[:not(:placeholder-shown)]:text-xs">
                        {currentT.fieldEmail}
                      </label>
                    </div>

                    <div className="relative group/input">
                      <textarea
                        rows={4}
                        required
                        value={leadForm.message}
                        onChange={(e) => setLeadForm({ ...leadForm, message: e.target.value })}
                        placeholder=" "
                        className="w-full bg-transparent border-b border-slate-300 dark:border-white/10 py-3 text-sm text-[#0D1C2E] dark:text-white focus:outline-none focus:border-[#00BFA5] dark:focus:border-[#00F5D4] transition-colors duration-300 resize-y min-h-[100px] peer"
                      />
                      <label className="absolute top-3 left-0 text-xs text-slate-500 dark:text-slate-300 tracking-wider uppercase pointer-events-none transition-all duration-300 peer-placeholder-shown:text-sm peer-placeholder-shown:top-3 peer-focus:top-[-12px] peer-focus:text-xs peer-focus:text-[#087A6D] dark:peer-focus:text-[#00F5D4] peer-[:not(:placeholder-shown)]:top-[-12px] peer-[:not(:placeholder-shown)]:text-xs">
                        {currentT.fieldMessage}
                      </label>
                    </div>

                    <div className="flex items-center gap-3 pt-2">
                      <input
                        type="checkbox"
                        id="form-newsletter"
                        checked={leadForm.newsletter}
                        onChange={(e) => setLeadForm({ ...leadForm, newsletter: e.target.checked })}
                        className="w-4 h-4 rounded-md border-slate-300 dark:border-white/20 bg-transparent accent-[#00BFA5] dark:accent-[#00F5D4] focus:ring-0 cursor-pointer"
                      />
                      <label htmlFor="form-newsletter" className="text-xs text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors cursor-pointer select-none">
                        {currentT.subscribeNews}
                      </label>
                    </div>

                    {submissionError && <p role="alert" className="text-sm text-red-600 dark:text-red-300">{submissionError}</p>}

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full py-4 px-6 bg-[#0F2040] dark:bg-[#2EE6D6] hover:bg-[#172B52] dark:hover:bg-[#52EDE1] text-white dark:text-[#0F2040] active:scale-[0.98] rounded-full transition-all duration-300 font-extrabold text-sm flex items-center justify-between group cursor-pointer shadow-xl"
                    >
                      <span className="font-black uppercase tracking-wider">{isSubmitting ? t.contact.submitRequest : currentT.submitNow}</span>
                      <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:translate-x-1.5 dir-rtl:group-hover:-translate-x-1.5 shadow-md">
                        <SiteIcon name={isRtl ? 'arrow_back' : 'arrow_forward'} className="text-white dark:text-[#0F2040] text-sm font-black" />
                      </div>
                    </button>

                  </form>
                )}

              </div>
            </ScrollReveal>
          </div>

          {/* RIGHT COLUMN: FAQ ACCORDION LIST */}
          <div className="lg:col-span-7 w-full">
            <ScrollReveal variant="fade-up">
              
              <div className="mb-10 sm:mb-12">
                <div className="inline-flex items-center gap-2 mb-3">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#00BFA5] dark:bg-[#00F5D4]" />
                  <span className="text-xs font-bold uppercase tracking-widest text-[#087A6D] dark:text-[#00F5D4]">{currentT.faqEyebrow}</span>
                </div>
                <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-[#0D1C2E] dark:text-white tracking-tight leading-none">
                  {language === 'en' ? faqsDraft?.title || currentT.faqTitle : currentT.faqTitle}
                </h2>
                {language === 'en' && faqsDraft?.description && <p className="mt-4 max-w-2xl text-sm leading-6 text-slate-500 dark:text-slate-300">{faqsDraft.description}</p>}
              </div>

              <div className="flex flex-col space-y-4">
                {currentT.faqItems.map((item, idx) => {
                  const isOpen = openFaqIndex === idx;
                  return (
                    <div
                      key={item.id}
                      className={`w-full text-left transition-all duration-300 pb-2 border-b ${
                        isOpen 
                          ? 'border-b-[#00BFA5] dark:border-b-[#00F5D4]'
                          : 'border-b-slate-200 dark:border-white/10 hover:border-b-slate-300 dark:hover:border-white/20'
                      }`}
                    >
                      <button
                        onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                        className="w-full py-5 flex items-center justify-between gap-5 text-left dir-rtl:text-right cursor-pointer group"
                      >
                        <div className="flex items-center gap-4 sm:gap-6">
                          <span className={`font-mono text-xs font-extrabold tracking-wider transition-colors duration-300 ${
                            isOpen ? 'text-[#087A6D] dark:text-[#00F5D4]' : 'text-slate-400 dark:text-slate-400'
                          }`}>
                            {formatLocalizedDigits(item.id, language)}
                          </span>
                          
                          <span className={`text-base sm:text-lg font-black tracking-tight leading-snug transition-colors duration-300 ${
                            isOpen ? 'text-[#0D1C2E] dark:text-white' : 'text-slate-700 dark:text-white/80 group-hover:text-[#0D1C2E] dark:group-hover:text-white'
                          }`}>
                            {item.q}
                          </span>
                        </div>

                        <div className={`w-8 h-8 rounded-full border flex items-center justify-center shrink-0 transition-all duration-300 ${
                          isOpen 
                            ? 'bg-[#00BFA5] dark:bg-[#00F5D4] border-[#00BFA5] dark:border-[#00F5D4] text-[#0B1F3A] rotate-90'
                            : 'border-slate-300 dark:border-white/20 text-slate-500 dark:text-white/50 group-hover:border-slate-400 dark:group-hover:border-white/40'
                        }`}>
                          <SiteIcon name={isRtl ? 'chevron_left' : 'chevron_right'} className="text-sm font-bold" />
                        </div>
                      </button>

                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                            className="overflow-hidden"
                          >
                            <p className="pb-6 pl-8 sm:pl-12 pr-4 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl font-medium">
                              {item.a}
                            </p>
                          </motion.div>
                        )}
                      </AnimatePresence>

                    </div>
                  );
                })}
              </div>

            </ScrollReveal>
          </div>

        </div>
      </section>

      {/* 3. CTA & FOOTER SECTION */}
      <Footer />

    </div>
  );
};

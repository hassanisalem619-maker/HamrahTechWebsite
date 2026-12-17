import React from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import logoImg from '../assets/images/logo.jpg';
import { SiteIcon } from './SiteIcon';
import { SiteImage } from './SiteImage';

export const Footer: React.FC = () => {
  const { t } = useApp();

  return (
    <footer className="w-full bg-[#EEF3F6] dark:bg-[#070D1A] border-t border-[#E2E8EE] dark:border-[#22304A] pt-16 pb-12 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-[#E2E8EE] dark:border-[#22304A]/60">
          
          {/* Brand Bio */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="relative w-11 h-11 rounded-xl overflow-hidden border border-[#E2E8EE] dark:border-[#22304A] bg-white shadow-sm shrink-0">
                <SiteImage
                  src={logoImg}
                  alt="Hamrah Tech Logo"
                  className="w-full h-full object-contain p-0.5"
                  referrerPolicy="no-referrer"
                />
              </div>
              <span className="text-2xl font-black tracking-tight text-[#0B1F3A] dark:text-[#F3F4F6]">
                Hamrah<span className="text-[#0B1F3A] dark:text-[#00F5D4]">Tech</span>
              </span>
            </div>
            <p className="text-[#475569] dark:text-[#9CA3AF] text-sm leading-relaxed max-w-sm">
              {t.hero.description1}
            </p>
            <div className="pt-2">
              <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#0B1F3A]/10 dark:bg-white/10 text-[#0B1F3A] dark:text-slate-200 text-xs font-bold">
                <SiteIcon name="verified" className="text-sm" />
<<<<<<< Updated upstream
                5★ Rated Digital Marketing Agency
=======
                {t.footer.ratingBadge}
>>>>>>> Stashed changes
              </span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-sm font-bold text-[#0B1F3A] dark:text-[#F3F4F6] tracking-wide uppercase">
<<<<<<< Updated upstream
              Quick Navigation
=======
              {t.footer.quickLinks}
>>>>>>> Stashed changes
            </h4>
            <ul className="space-y-2 text-sm text-[#475569] dark:text-[#9CA3AF]">
              <li>
                <Link to="/" className="hover:text-[#00BFA5] dark:hover:text-[#00F5D4] transition-colors cursor-pointer">
                  {t.nav.home}
                </Link>
              </li>
              <li>
                <Link to="/about-us" className="hover:text-[#00BFA5] dark:hover:text-[#00F5D4] transition-colors cursor-pointer">
                  {t.nav.aboutUs}
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-[#00BFA5] dark:hover:text-[#00F5D4] transition-colors cursor-pointer">
                  {t.nav.services}
                </Link>
              </li>
              <li>
                <Link to="/faqs" className="hover:text-[#00BFA5] dark:hover:text-[#00F5D4] transition-colors cursor-pointer">
                  {t.nav.faqs}
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#00BFA5] dark:hover:text-[#00F5D4] transition-colors cursor-pointer">
                  {t.nav.contact}
                </Link>
              </li>
            </ul>
          </div>

          {/* Capabilities */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-sm font-bold text-[#0B1F3A] dark:text-[#F3F4F6] tracking-wide uppercase">
<<<<<<< Updated upstream
              Core Solutions
            </h4>
            <ul className="space-y-2 text-sm text-[#475569] dark:text-[#9CA3AF]">
              <li>SEO & Organic Search</li>
              <li>Google & Meta Ads</li>
              <li>High-Converting Web Design</li>
              <li>Brand Identity & Style</li>
              <li>Social Media Management</li>
=======
              {t.aboutUs.servicesTitle}
            </h4>
            <ul className="space-y-2 text-sm text-[#475569] dark:text-[#9CA3AF]">
              <li>{t.servicesExplorer.tabs.seo}</li>
              <li>{t.servicesExplorer.tabs.ads}</li>
              <li>{t.servicesExplorer.tabs.web}</li>
              <li>{t.servicesExplorer.tabs.brand}</li>
              <li>{t.servicesExplorer.tabs.social}</li>
>>>>>>> Stashed changes
            </ul>
          </div>

          {/* Contact Us */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-sm font-bold text-[#0B1F3A] dark:text-[#F3F4F6] tracking-wide uppercase">
<<<<<<< Updated upstream
              Get In Touch
=======
              {t.nav.getInTouch}
>>>>>>> Stashed changes
            </h4>
            <div className="space-y-2.5 text-xs text-[#475569] dark:text-[#9CA3AF]">
              <div className="flex items-start gap-2">
                <SiteIcon name="location_on" className="text-sm text-[#00BFA5] dark:text-[#00F5D4]" />
                <span>{t.contact.addressVal}</span>
              </div>
              <div className="flex items-center gap-2">
                <SiteIcon name="mail" className="text-sm text-[#00BFA5] dark:text-[#00F5D4]" />
                <span>{t.contact.emailVal}</span>
              </div>
              <div className="flex items-center gap-2">
                <SiteIcon name="call" className="text-sm text-[#00BFA5] dark:text-[#00F5D4]" />
                <span>{t.contact.phoneVal}</span>
              </div>
              <div className="flex items-center gap-2">
                <SiteIcon name="schedule" className="text-sm text-[#00BFA5] dark:text-[#00F5D4]" />
                <span>{t.contact.hoursVal}</span>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#475569] dark:text-[#9CA3AF]">
<<<<<<< Updated upstream
          <p>© {new Date().getFullYear()} Hamrah Tech. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link to="/faqs" className="hover:text-[#00BFA5] dark:hover:text-[#00F5D4] transition-colors">Privacy Policy</Link>
            <Link to="/faqs" className="hover:text-[#00BFA5] dark:hover:text-[#00F5D4] transition-colors">Terms of Service</Link>
            <Link to="/contact" className="hover:text-[#00BFA5] dark:hover:text-[#00F5D4] transition-colors">24/7 Client Support</Link>
=======
          <p>{t.footer.copyright}</p>
          <div className="flex items-center gap-6">
            <Link to="/faqs" className="hover:text-[#00BFA5] dark:hover:text-[#00F5D4] transition-colors">{t.footer.privacyPolicy}</Link>
            <Link to="/faqs" className="hover:text-[#00BFA5] dark:hover:text-[#00F5D4] transition-colors">{t.footer.termsOfService}</Link>
            <Link to="/contact" className="hover:text-[#00BFA5] dark:hover:text-[#00F5D4] transition-colors">{t.footer.support247}</Link>
>>>>>>> Stashed changes
          </div>
        </div>

      </div>
    </footer>
  );
};

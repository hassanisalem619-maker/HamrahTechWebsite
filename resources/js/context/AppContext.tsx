import React, { createContext, useCallback, useContext, useMemo, useState, useEffect, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Language, translations, TranslationSchema } from '../i18n/translations';
<<<<<<< Updated upstream
import {
  applyTranslationOverrides,
  deleteSiteImageOverride,
  getTranslationEntries,
  getSiteImageId,
  readSiteImageOverrides,
  readTranslationOverrides,
  saveTranslationOverrides,
  TranslationOverrides,
  writeSiteImageOverride,
=======
import { adminApi, publicContentApi } from '../API';
import {
  applyTranslationOverrides,
  getTranslationEntries,
  getSiteImageId,
  TranslationOverrides,
>>>>>>> Stashed changes
} from '../siteContent';

export type PageView = 'home' | 'about-us' | 'services' | 'gallery' | 'faqs' | 'contact';
export type ThemeMode = 'dark' | 'light';

<<<<<<< Updated upstream
=======
export interface SitePageContent {
  title: string;
  description: string;
  imageUrl: string;
}

>>>>>>> Stashed changes
interface AppContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  theme: ThemeMode;
  setTheme: (theme: ThemeMode) => void;
  toggleTheme: () => void;
  currentPage: PageView;
  setCurrentPage: (page: PageView) => void;
  t: TranslationSchema;
  translationOverrides: TranslationOverrides;
  updateTranslation: (language: Language, path: string, value: string | null) => void;
<<<<<<< Updated upstream
=======
  pageContent: Partial<Record<PageView, SitePageContent>>;
  contentApiError: string | null;
>>>>>>> Stashed changes
  siteImageOverrides: Record<string, string>;
  replaceSiteImage: (assetId: string, image: File) => Promise<void>;
  removeSiteImageReplacement: (assetId: string) => Promise<void>;
  resolveSiteImage: (source: string) => string;
  isRtl: boolean;
  isConsultationModalOpen: boolean;
  openConsultationModal: () => void;
  closeConsultationModal: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>('en');
  const [theme, setThemeState] = useState<ThemeMode>('light');
  const [isConsultationModalOpen, setIsConsultationModalOpen] = useState(false);
<<<<<<< Updated upstream
  const [translationOverrides, setTranslationOverrides] = useState<TranslationOverrides>(readTranslationOverrides);
  const [siteImageOverrides, setSiteImageOverrides] = useState<Record<string, string>>({});
  const siteImageUrls = useRef<string[]>([]);
=======
  const [translationOverrides, setTranslationOverrides] = useState<TranslationOverrides>({
    en: {},
    prs: {},
    pus: {},
  });
  const [pageContent, setPageContent] = useState<Partial<Record<PageView, SitePageContent>>>({});
  const [pageApiError, setPageApiError] = useState<string | null>(null);
  const [translationApiError, setTranslationApiError] = useState<string | null>(null);
  const [siteImageOverrides, setSiteImageOverrides] = useState<Record<string, string>>({});
>>>>>>> Stashed changes
  const isMounted = useRef(false);

  const location = useLocation();
  const navigate = useNavigate();

  // Derive current page from URL path
  const getPageFromPath = (path: string): PageView => {
    const cleanPath = path.replace(/^\//, '');
    if (!cleanPath || cleanPath === 'home') return 'home';
    if (cleanPath === 'about-us' || cleanPath === 'about') return 'about-us';
    if (cleanPath === 'services' || cleanPath === 'our-services') return 'services';
    if (cleanPath === 'gallery' || cleanPath === 'products') return 'gallery';
    if (cleanPath === 'faqs' || cleanPath === 'faq') return 'faqs';
    if (cleanPath === 'contact') return 'contact';
    return 'home';
  };

  const currentPage = getPageFromPath(location.pathname);

  const setCurrentPage = (page: PageView) => {
    const targetPath = page === 'home' ? '/' : `/${page}`;
    if (location.pathname !== targetPath) {
      navigate(targetPath);
    }
  };

  const isRtl = language === 'prs' || language === 'pus';
  const t = useMemo(
    () => applyTranslationOverrides(translations[language], translationOverrides[language]),
    [language, translationOverrides],
  );
<<<<<<< Updated upstream
=======
  const contentApiError = pageApiError ?? translationApiError;
>>>>>>> Stashed changes

  const updateTranslation = useCallback((targetLanguage: Language, path: string, value: string | null) => {
    if (!getTranslationEntries(translations[targetLanguage]).some((entry) => entry.path === path)) {
      throw new Error(`Unknown translation path: ${path}`);
    }

    const updatedOverrides: TranslationOverrides = {
      ...translationOverrides,
      [targetLanguage]: { ...translationOverrides[targetLanguage] },
    };

    if (value === null) delete updatedOverrides[targetLanguage][path];
    else updatedOverrides[targetLanguage][path] = value;

<<<<<<< Updated upstream
    saveTranslationOverrides(updatedOverrides);
    setTranslationOverrides(updatedOverrides);
  }, [translationOverrides]);

  const reloadSiteImageOverrides = useCallback(async () => {
    const blobs = await readSiteImageOverrides();
    if (!isMounted.current) return;
    const imageUrls = Object.fromEntries(
      Object.entries(blobs).map(([assetId, blob]) => [assetId, URL.createObjectURL(blob)]),
    );
    siteImageUrls.current.forEach((url) => URL.revokeObjectURL(url));
    siteImageUrls.current = Object.values(imageUrls);
    setSiteImageOverrides(imageUrls);
  }, []);

  const replaceSiteImage = useCallback(async (assetId: string, image: File) => {
    await writeSiteImageOverride(assetId, image);
    await reloadSiteImageOverrides();
  }, [reloadSiteImageOverrides]);

  const removeSiteImageReplacement = useCallback(async (assetId: string) => {
    await deleteSiteImageOverride(assetId);
    await reloadSiteImageOverrides();
  }, [reloadSiteImageOverrides]);
=======
    setTranslationOverrides(updatedOverrides);
  }, [translationOverrides]);

  const replaceSiteImage = useCallback(async (assetId: string, image: File) => {
    const imageUrl = await adminApi.saveSiteImage(assetId, image);
    setSiteImageOverrides((current) => ({ ...current, [assetId]: imageUrl }));
  }, []);

  const removeSiteImageReplacement = useCallback(async (assetId: string) => {
    await adminApi.removeSiteImage(assetId);
    setSiteImageOverrides((current) => {
      const updated = { ...current };
      delete updated[assetId];
      return updated;
    });
  }, []);
>>>>>>> Stashed changes

  const resolveSiteImage = useCallback((source: string) => {
    const assetId = getSiteImageId(source);
    return assetId ? siteImageOverrides[assetId] ?? source : source;
  }, [siteImageOverrides]);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    const dir = lang === 'en' ? 'ltr' : 'rtl';
    document.documentElement.dir = dir;
    document.documentElement.lang = lang === 'en' ? 'en' : lang === 'prs' ? 'fa' : 'ps';
  };

  const setTheme = (mode: ThemeMode) => {
    // Smooth cross-fade visual transition effect
    const overlay = document.createElement('div');
    overlay.className = 'fixed inset-0 z-[9999] pointer-events-none transition-opacity duration-300 bg-black/15 dark:bg-white/15 opacity-0';
    document.body.appendChild(overlay);
    requestAnimationFrame(() => {
      overlay.style.opacity = '1';
    });

    setThemeState(mode);
    if (mode === 'dark') {
      document.documentElement.classList.add('dark');
      document.body.className = 'bg-[#0A1224] text-[#F3F4F6] antialiased transition-colors duration-500';
    } else {
      document.documentElement.classList.remove('dark');
      document.body.className = 'bg-[#F8F9FF] text-[#0D1C2E] antialiased transition-colors duration-500';
    }

    setTimeout(() => {
      overlay.style.opacity = '0';
      setTimeout(() => {
        if (overlay.parentNode) {
          overlay.parentNode.removeChild(overlay);
        }
      }, 300);
    }, 150);
  };

  const toggleTheme = () => {
    setTheme(theme === 'dark' ? 'light' : 'dark');
  };

  useEffect(() => {
    setLanguage('en');
    setTheme('light');
  }, []);

  useEffect(() => {
    isMounted.current = true;

<<<<<<< Updated upstream
    const handleTranslationStorage = (event: StorageEvent) => {
      if (event.key === 'hamrah-site-translations') setTranslationOverrides(readTranslationOverrides());
    };

    void reloadSiteImageOverrides().catch((error: unknown) => {
      console.error('Unable to load site image replacements from browser storage.', error);
    });
    window.addEventListener('storage', handleTranslationStorage);
    return () => {
      isMounted.current = false;
      window.removeEventListener('storage', handleTranslationStorage);
      siteImageUrls.current.forEach((url) => URL.revokeObjectURL(url));
      siteImageUrls.current = [];
    };
  }, [reloadSiteImageOverrides]);
=======
    void Promise.all([publicContentApi.pages(), publicContentApi.settings()])
      .then(([pages, settings]) => {
        if (!isMounted.current) return;
        const pageBySlug = Object.fromEntries(
          pages.map((page) => [page.slug, {
            title: page.title,
            description: page.content ?? '',
            imageUrl: typeof page.metadata?.imageUrl === 'string' ? page.metadata.imageUrl : '',
          }]),
        );
        setPageContent({
          home: pageBySlug.home,
          'about-us': pageBySlug.about,
          services: pageBySlug.services,
          gallery: pageBySlug.gallery,
          faqs: pageBySlug.faqs,
          contact: pageBySlug.contact,
        });
        const imageOverrides = settings.site_image_overrides;
        if (typeof imageOverrides === 'object' && imageOverrides !== null && !Array.isArray(imageOverrides)) {
          setSiteImageOverrides(Object.fromEntries(
            Object.entries(imageOverrides).filter((entry): entry is [string, string] => typeof entry[1] === 'string'),
          ));
        }
        setPageApiError(null);
      })
      .catch((error: unknown) => {
        console.error('Unable to load published site pages and settings from the API.', error);
        if (isMounted.current) {
          setPageApiError('Website pages and settings could not be loaded from the backend.');
        }
      });

    return () => {
      isMounted.current = false;
    };
  }, []);

  useEffect(() => {
    let active = true;
    void publicContentApi.translations(language)
      .then((overrides) => {
        if (!active) return;
        if (Object.keys(overrides).length === 0) {
          throw new Error(`No published translations are available for ${language}.`);
        }
        setTranslationOverrides((current) => ({ ...current, [language]: overrides }));
        setTranslationApiError(null);
      })
      .catch((error: unknown) => {
        console.error(`Unable to load ${language} translations from the API.`, error);
        if (active) {
          setTranslationApiError(`Website translations for ${language} could not be loaded from the backend.`);
        }
      });
    return () => {
      active = false;
    };
  }, [language]);
>>>>>>> Stashed changes

  return (
    <AppContext.Provider
      value={{
        language,
        setLanguage,
        theme,
        setTheme,
        toggleTheme,
        currentPage,
        setCurrentPage,
        t,
        translationOverrides,
        updateTranslation,
<<<<<<< Updated upstream
=======
        pageContent,
        contentApiError,
>>>>>>> Stashed changes
        siteImageOverrides,
        replaceSiteImage,
        removeSiteImageReplacement,
        resolveSiteImage,
        isRtl,
        isConsultationModalOpen,
        openConsultationModal: () => setIsConsultationModalOpen(true),
        closeConsultationModal: () => setIsConsultationModalOpen(false),
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};

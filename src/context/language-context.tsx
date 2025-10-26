
'use client';

import React, { createContext, useState, useContext, useEffect, ReactNode, useCallback } from 'react';
import { useUser, useFirestore, useMemoFirebase } from '@/firebase';
import { doc, setDoc } from 'firebase/firestore';
import { translations as enTranslations } from '@/locales/en';
import { translations as hiTranslations } from '@/locales/hi';
import { translations as teTranslations } from '@/locales/te';
import { translations as knTranslations } from '@/locales/kn';
import { translations as taTranslations } from '@/locales/ta';

const availableTranslations: Record<string, any> = {
  en: enTranslations,
  hi: hiTranslations,
  te: teTranslations,
  kn: knTranslations,
  ta: taTranslations,
};

interface LanguageContextType {
  language: string;
  setLanguage: (language: string) => void;
  translations: any;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState('en');
  const { user } = useUser();
  const firestore = useFirestore();

  const setLanguage = useCallback((lang: string) => {
    setLanguageState(lang);
    if (user && firestore) {
      const userDocRef = doc(firestore, 'farmers', user.uid);
      setDoc(userDocRef, { language: lang }, { merge: true });
    }
  }, [user, firestore]);

  const translations = useMemoFirebase(() => {
    return availableTranslations[language] || enTranslations;
  }, [language]);
  
  const t = (key: string) => {
      return translations[key] || key;
  }

  return (
    <LanguageContext.Provider value={{ language, setLanguage, translations, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}

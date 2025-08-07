import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { translations, Translation, SupportedLanguage } from '@/data/translations';

interface LanguageContextType {
  currentLanguage: SupportedLanguage;
  translations: Translation;
  changeLanguage: (language: SupportedLanguage) => void;
  isLoading: boolean;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}

interface LanguageProviderProps {
  children: ReactNode;
}

export function LanguageProvider({ children }: LanguageProviderProps) {
  const [currentLanguage, setCurrentLanguage] = useState<SupportedLanguage>('en');
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    // Load saved language preference
    const savedLanguage = localStorage.getItem('preferred-language') as SupportedLanguage;
    if (savedLanguage && translations[savedLanguage]) {
      setCurrentLanguage(savedLanguage);
    }
  }, []);

  const changeLanguage = (language: SupportedLanguage) => {
    setIsLoading(true);
    
    // Simulate loading time for smooth transition
    setTimeout(() => {
      setCurrentLanguage(language);
      localStorage.setItem('preferred-language', language);
      setIsLoading(false);
    }, 800);
  };

  return (
    <LanguageContext.Provider value={{
      currentLanguage,
      translations: translations[currentLanguage],
      changeLanguage,
      isLoading
    }}>
      {children}
    </LanguageContext.Provider>
  );
}

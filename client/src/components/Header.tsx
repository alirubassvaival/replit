import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { ChartLine, Globe, ChevronDown } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { languageNames, languageFlags, SupportedLanguage } from '@/data/translations';

export function Header() {
  const { currentLanguage, translations, changeLanguage } = useLanguage();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const handleLanguageChange = (language: SupportedLanguage) => {
    changeLanguage(language);
    setIsDropdownOpen(false);
  };

  return (
    <header className="bg-white shadow-material sticky top-0 z-40 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo and Title */}
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
              <ChartLine className="text-primary-foreground text-sm" size={16} />
            </div>
            <h1 className="text-xl font-medium text-foreground" data-testid="app-title">
              {translations.app_title}
            </h1>
          </div>

          {/* Language Selector */}
          <DropdownMenu open={isDropdownOpen} onOpenChange={setIsDropdownOpen}>
            <DropdownMenuTrigger asChild>
              <Button 
                variant="ghost" 
                className="flex items-center space-x-2 px-4 py-2 hover:bg-accent transition-colors duration-200"
                data-testid="language-selector"
              >
                <Globe className="text-primary" size={16} />
                <span className="text-sm font-medium">
                  {languageNames[currentLanguage]}
                </span>
                <ChevronDown 
                  className={`text-xs text-muted-foreground transition-transform duration-200 ${isDropdownOpen ? 'rotate-180' : ''}`}
                  size={12}
                />
              </Button>
            </DropdownMenuTrigger>
            
            <DropdownMenuContent align="end" className="w-48">
              {Object.entries(languageNames).map(([lang, name]) => (
                <DropdownMenuItem
                  key={lang}
                  onClick={() => handleLanguageChange(lang as SupportedLanguage)}
                  className="flex items-center space-x-3 cursor-pointer"
                  data-testid={`language-option-${lang}`}
                >
                  <span className="text-lg">{languageFlags[lang as SupportedLanguage]}</span>
                  <span className="text-sm">{name}</span>
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  );
}

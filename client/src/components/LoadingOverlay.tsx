import { useLanguage } from '@/contexts/LanguageContext';

export function LoadingOverlay() {
  const { isLoading, translations } = useLanguage();

  if (!isLoading) return null;

  return (
    <div 
      className="fixed inset-0 bg-white/90 z-50 flex items-center justify-center transition-all duration-300"
      data-testid="loading-overlay"
    >
      <div className="flex flex-col items-center space-y-4">
        <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin" />
        <p className="text-sm text-muted-foreground">{translations.loading}</p>
      </div>
    </div>
  );
}

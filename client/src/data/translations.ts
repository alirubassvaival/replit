export type SupportedLanguage = 'en' | 'es' | 'fr';

export interface Translation {
  app_title: string;
  loading: string;
  total_users: string;
  revenue: string;
  conversion_rate: string;
  active_sessions: string;
  from_last_month: string;
  monthly_revenue: string;
  last_12_months: string;
  user_growth: string;
  new_vs_returning: string;
  traffic_sources: string;
  current_period: string;
  organic_search: string;
  direct_traffic: string;
  social_media: string;
  referral: string;
  new_users: string;
  returning_users: string;
  organic: string;
  direct: string;
  social: string;
}

export const translations: Record<SupportedLanguage, Translation> = {
  en: {
    app_title: "Analytics Dashboard",
    loading: "Loading...",
    total_users: "Total Users",
    revenue: "Revenue",
    conversion_rate: "Conversion Rate",
    active_sessions: "Active Sessions",
    from_last_month: "from last month",
    monthly_revenue: "Monthly Revenue",
    last_12_months: "Last 12 months",
    user_growth: "User Growth",
    new_vs_returning: "New vs Returning",
    traffic_sources: "Traffic Sources",
    current_period: "Current Period",
    organic_search: "Organic Search",
    direct_traffic: "Direct Traffic",
    social_media: "Social Media",
    referral: "Referral",
    new_users: "New Users",
    returning_users: "Returning Users",
    organic: "Organic",
    direct: "Direct",
    social: "Social"
  },
  es: {
    app_title: "Panel de Análisis",
    loading: "Cargando...",
    total_users: "Usuarios Totales",
    revenue: "Ingresos",
    conversion_rate: "Tasa de Conversión",
    active_sessions: "Sesiones Activas",
    from_last_month: "del mes pasado",
    monthly_revenue: "Ingresos Mensuales",
    last_12_months: "Últimos 12 meses",
    user_growth: "Crecimiento de Usuarios",
    new_vs_returning: "Nuevos vs Recurrentes",
    traffic_sources: "Fuentes de Tráfico",
    current_period: "Período Actual",
    organic_search: "Búsqueda Orgánica",
    direct_traffic: "Tráfico Directo",
    social_media: "Redes Sociales",
    referral: "Referencias",
    new_users: "Usuarios Nuevos",
    returning_users: "Usuarios Recurrentes",
    organic: "Orgánico",
    direct: "Directo",
    social: "Social"
  },
  fr: {
    app_title: "Tableau de Bord Analytique",
    loading: "Chargement...",
    total_users: "Utilisateurs Totaux",
    revenue: "Revenus",
    conversion_rate: "Taux de Conversion",
    active_sessions: "Sessions Actives",
    from_last_month: "du mois dernier",
    monthly_revenue: "Revenus Mensuels",
    last_12_months: "12 derniers mois",
    user_growth: "Croissance des Utilisateurs",
    new_vs_returning: "Nouveaux vs Récurrents",
    traffic_sources: "Sources de Trafic",
    current_period: "Période Actuelle",
    organic_search: "Recherche Organique",
    direct_traffic: "Trafic Direct",
    social_media: "Médias Sociaux",
    referral: "Référencement",
    new_users: "Nouveaux Utilisateurs",
    returning_users: "Utilisateurs Récurrents",
    organic: "Organique",
    direct: "Direct",
    social: "Social"
  }
};

export const languageNames: Record<SupportedLanguage, string> = {
  en: 'English',
  es: 'Español', 
  fr: 'Français'
};

export const languageFlags: Record<SupportedLanguage, string> = {
  en: '🇺🇸',
  es: '🇪🇸',
  fr: '🇫🇷'
};

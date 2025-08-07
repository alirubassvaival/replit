import { SupportedLanguage } from './translations';

export interface StatsData {
  totalUsers: number;
  revenue: number;
  conversionRate: number;
  activeSessions: number;
}

export interface MonthlyRevenue {
  month: string;
  revenue: number;
}

export interface UserGrowthData {
  newUsers: number;
  returningUsers: number;
}

export interface TrafficSourceData {
  source: string;
  percentage: number;
  color: string;
}

export const statsData: StatsData = {
  totalUsers: 24567,
  revenue: 89432,
  conversionRate: 3.24,
  activeSessions: 1423
};

export const getMonthlyRevenueData = (language: SupportedLanguage): MonthlyRevenue[] => {
  const monthLabels = {
    en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    es: ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'],
    fr: ['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Jun', 'Jul', 'Aoû', 'Sep', 'Oct', 'Nov', 'Déc']
  };

  const revenueValues = [65000, 59000, 80000, 81000, 56000, 75000, 89000, 84000, 92000, 78000, 85000, 95000];

  return monthLabels[language].map((month, index) => ({
    month,
    revenue: revenueValues[index]
  }));
};

export const userGrowthData: UserGrowthData = {
  newUsers: 15420,
  returningUsers: 9147
};

export const getTrafficSourceData = (language: SupportedLanguage): TrafficSourceData[] => {
  const sourceLabels = {
    en: ['Organic Search', 'Direct Traffic', 'Social Media', 'Referral'],
    es: ['Búsqueda Orgánica', 'Tráfico Directo', 'Redes Sociales', 'Referencias'],
    fr: ['Recherche Organique', 'Trafic Direct', 'Médias Sociaux', 'Référencement']
  };

  const percentages = [45.2, 28.7, 16.8, 9.3];
  const colors = ['hsl(203.8863, 88.2845%, 53.1373%)', 'hsl(147.1429, 78.5047%, 41.9608%)', 'hsl(42.0290, 92.8251%, 56.2745%)', 'hsl(271.5, 81.3%, 55.9%)'];

  return sourceLabels[language].map((source, index) => ({
    source,
    percentage: percentages[index],
    color: colors[index]
  }));
};

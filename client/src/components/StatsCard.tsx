import { Card, CardContent } from '@/components/ui/card';
import { ReactNode } from 'react';

interface StatsCardProps {
  title: string;
  value: string;
  change: string;
  changeType: 'positive' | 'negative';
  icon: ReactNode;
  iconBg: string;
  changeLabel: string;
}

export function StatsCard({ title, value, change, changeType, icon, iconBg, changeLabel }: StatsCardProps) {
  return (
    <Card className="hover:shadow-material-lg transition-shadow duration-200" data-testid={`stats-card-${title.toLowerCase().replace(/\s+/g, '-')}`}>
      <CardContent className="p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-muted-foreground font-medium">{title}</p>
            <p className="text-3xl font-bold text-foreground mt-1" data-testid={`stats-value-${title.toLowerCase().replace(/\s+/g, '-')}`}>
              {value}
            </p>
          </div>
          <div className={`w-12 h-12 ${iconBg} rounded-full flex items-center justify-center`}>
            {icon}
          </div>
        </div>
        <div className="mt-4 flex items-center">
          <span 
            className={`text-sm font-medium ${changeType === 'positive' ? 'text-stats-positive' : 'text-stats-negative'}`}
            data-testid={`stats-change-${title.toLowerCase().replace(/\s+/g, '-')}`}
          >
            {changeType === 'positive' ? '+' : ''}{change}
          </span>
          <span className="text-xs text-muted-foreground ml-2">{changeLabel}</span>
        </div>
      </CardContent>
    </Card>
  );
}

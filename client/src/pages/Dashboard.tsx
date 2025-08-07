import { Header } from '@/components/Header';
import { StatsCard } from '@/components/StatsCard';
import { LoadingOverlay } from '@/components/LoadingOverlay';
import { useLanguage } from '@/contexts/LanguageContext';
import { statsData, getMonthlyRevenueData, userGrowthData, getTrafficSourceData } from '@/data/chartData';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer, PieChart, Pie, Cell, BarChart, Bar, Tooltip, Legend } from 'recharts';
import { Users, DollarSign, Percent, Eye, Calendar, PieChart as PieChartIcon } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function Dashboard() {
  const { translations, currentLanguage } = useLanguage();

  const monthlyRevenueData = getMonthlyRevenueData(currentLanguage);
  const trafficSourceData = getTrafficSourceData(currentLanguage);

  const userChartData = [
    { name: translations.new_users, value: userGrowthData.newUsers, fill: 'hsl(203.8863, 88.2845%, 53.1373%)' },
    { name: translations.returning_users, value: userGrowthData.returningUsers, fill: 'hsl(147.1429, 78.5047%, 41.9608%)' }
  ];

  const formatCurrency = (value: number) => `$${value.toLocaleString()}`;
  const formatPercentage = (value: number) => `${value}%`;

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <LoadingOverlay />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Test Success Message */}
        <div className="text-center mb-8">
          <h1 className="text-6xl font-bold text-green-600 mb-4">TESTED SUCCESSFULLY</h1>
          <p className="text-xl text-muted-foreground">Local development environment is working perfectly!</p>
        </div>
        
        {/* Stats Overview */}
        <section className="mb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <StatsCard
              title={translations.total_users}
              value={statsData.totalUsers.toLocaleString()}
              change="12.5%"
              changeType="positive"
              changeLabel={translations.from_last_month}
              icon={<Users className="text-primary" size={20} />}
              iconBg="bg-primary/10"
            />
            
            <StatsCard
              title={translations.revenue}
              value={formatCurrency(statsData.revenue)}
              change="8.2%"
              changeType="positive"
              changeLabel={translations.from_last_month}
              icon={<DollarSign className="text-stats-positive" size={20} />}
              iconBg="bg-stats-positive/10"
            />
            
            <StatsCard
              title={translations.conversion_rate}
              value={`${statsData.conversionRate}%`}
              change="2.1%"
              changeType="negative"
              changeLabel={translations.from_last_month}
              icon={<Percent className="text-stats-warning" size={20} />}
              iconBg="bg-stats-warning/10"
            />
            
            <StatsCard
              title={translations.active_sessions}
              value={statsData.activeSessions.toLocaleString()}
              change="18.7%"
              changeType="positive"
              changeLabel={translations.from_last_month}
              icon={<Eye className="text-stats-purple" size={20} />}
              iconBg="bg-stats-purple/10"
            />
          </div>
        </section>

        {/* Charts Section */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Revenue Chart */}
          <Card className="hover:shadow-material-lg transition-shadow duration-200" data-testid="revenue-chart-card">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-lg font-semibold">{translations.monthly_revenue}</CardTitle>
              <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                <Calendar size={16} />
                <span>{translations.last_12_months}</span>
              </div>
            </CardHeader>
            <CardContent>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={monthlyRevenueData}>
                    <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                    <XAxis dataKey="month" />
                    <YAxis tickFormatter={formatCurrency} />
                    <Tooltip formatter={(value: number) => [formatCurrency(value), translations.revenue]} />
                    <Line 
                      type="monotone" 
                      dataKey="revenue" 
                      stroke="hsl(203.8863, 88.2845%, 53.1373%)" 
                      strokeWidth={3}
                      fill="hsl(203.8863, 88.2845%, 53.1373%)"
                      fillOpacity={0.1}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          {/* User Growth Chart */}
          <Card className="hover:shadow-material-lg transition-shadow duration-200" data-testid="user-growth-chart-card">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-lg font-semibold">{translations.user_growth}</CardTitle>
              <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                <Users size={16} />
                <span>{translations.new_vs_returning}</span>
              </div>
            </CardHeader>
            <CardContent>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={userChartData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={120}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {userChartData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.fill} />
                      ))}
                    </Pie>
                    <Tooltip formatter={(value: number) => [value.toLocaleString(), '']} />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Traffic Sources */}
        <section>
          <Card className="hover:shadow-material-lg transition-shadow duration-200" data-testid="traffic-sources-card">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-lg font-semibold">{translations.traffic_sources}</CardTitle>
              <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                <PieChartIcon size={16} />
                <span>{translations.current_period}</span>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="md:col-span-2">
                  <div className="h-80">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={trafficSourceData}>
                        <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                        <XAxis dataKey="source" />
                        <YAxis tickFormatter={formatPercentage} />
                        <Tooltip formatter={(value: number) => [`${value}%`, '']} />
                        <Bar dataKey="percentage" radius={[8, 8, 0, 0]}>
                          {trafficSourceData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Bar>
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>
                <div className="space-y-4">
                  {trafficSourceData.map((item, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-accent rounded-lg">
                      <div className="flex items-center space-x-3">
                        <div 
                          className="w-4 h-4 rounded-full" 
                          style={{ backgroundColor: item.color }}
                        />
                        <span className="text-sm font-medium">{item.source}</span>
                      </div>
                      <span className="text-sm font-bold text-foreground">
                        {item.percentage}%
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </section>
      </main>
    </div>
  );
}

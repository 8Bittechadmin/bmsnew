import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { PageHeader } from '@/components/common/PageHeader';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Download, TrendingUp, Users, Calendar, DollarSign } from 'lucide-react';
import { dashboardStats } from '@/data/mockData';

const kpiData = [
  { label: 'Revenue This Month', value: `₹${dashboardStats.monthlyRevenue.toLocaleString()}`, change: '+8%', icon: DollarSign },
  { label: 'Bookings This Month', value: '24', change: '+12%', icon: Calendar },
  { label: 'New Clients', value: '8', change: '+5%', icon: Users },
  { label: 'Avg. Event Value', value: '₹42,000', change: '+3%', icon: TrendingUp },
];

export const Reports = () => {
  return (
    <DashboardLayout>
      <PageHeader
        title="Reports & Analytics"
        description="View business insights and KPIs"
        actions={
          <Button>
            <Download className="h-4 w-4 mr-2" />
            Export PDF
          </Button>
        }
      />

      {/* KPI Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 mb-6">
        {kpiData.map((kpi) => (
          <Card key={kpi.label}>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">{kpi.label}</p>
                  <p className="text-2xl font-bold">{kpi.value}</p>
                  <p className="text-sm text-green-600">{kpi.change} from last month</p>
                </div>
                <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <kpi.icon className="h-5 w-5 text-primary" />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Revenue Chart Placeholder */}
        <Card>
          <CardHeader>
            <CardTitle>Revenue Trend</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64 flex items-center justify-center bg-muted/30 rounded-lg">
              <div className="text-center text-muted-foreground">
                <TrendingUp className="h-12 w-12 mx-auto mb-2 opacity-50" />
                <p>Revenue Chart</p>
                <p className="text-sm">Integrate Recharts for visualization</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Bookings by Event Type */}
        <Card>
          <CardHeader>
            <CardTitle>Bookings by Event Type</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { type: 'Wedding', count: 45, percentage: 40 },
                { type: 'Corporate', count: 30, percentage: 27 },
                { type: 'Birthday', count: 20, percentage: 18 },
                { type: 'Anniversary', count: 17, percentage: 15 },
              ].map((item) => (
                <div key={item.type}>
                  <div className="flex justify-between text-sm mb-1">
                    <span>{item.type}</span>
                    <span className="text-muted-foreground">{item.count} bookings</span>
                  </div>
                  <div className="h-2 bg-muted rounded-full overflow-hidden">
                    <div
                      className="h-full bg-primary rounded-full"
                      style={{ width: `${item.percentage}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default Reports;

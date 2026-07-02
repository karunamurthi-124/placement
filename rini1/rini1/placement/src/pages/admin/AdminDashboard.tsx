import { useData } from '@/contexts/DataContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Users, UserCheck, UserX, TrendingUp, ThumbsUp, ThumbsDown } from 'lucide-react';
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

const COLORS = ['hsl(217, 91%, 60%)', 'hsl(262, 83%, 58%)', 'hsl(142, 71%, 45%)', 'hsl(38, 92%, 50%)', 'hsl(0, 84%, 60%)'];

const AdminDashboard = () => {
  const { students, companies, companyInterests } = useData();
  const currentYear = students.filter(s => s.year === 4);
  const willing = currentYear.filter(s => s.placementWilling);
  const placed = willing.filter(s => s.placementStatus === 'placed');
  const notPlaced = willing.filter(s => s.placementStatus !== 'placed');

  const totalInterested = companyInterests.filter(i => i.status === 'interested').length;
  const totalNotInterested = companyInterests.filter(i => i.status === 'not_interested').length;

  const stats = [
    { label: 'Total Students', value: currentYear.length, icon: Users, color: 'text-primary' },
    { label: 'Willing', value: willing.length, icon: TrendingUp, color: 'text-accent' },
    { label: 'Placed', value: placed.length, icon: UserCheck, color: 'text-success' },
    { label: 'Not Placed', value: notPlaced.length, icon: UserX, color: 'text-warning' },
  ];

  const willingData = [
    { name: 'Willing', value: willing.length },
    { name: 'Not Willing', value: currentYear.length - willing.length },
  ];

  const categoryData = ['MNC', 'Startup', 'Product-based', 'Service-based'].map(cat => ({
    name: cat,
    count: placed.filter(s => s.companyCategory === cat).length,
  }));

  const interestByCompany = companies.map(company => {
    const interested = companyInterests.filter(i => i.companyId === company.id && i.status === 'interested').length;
    const notInterested = companyInterests.filter(i => i.companyId === company.id && i.status === 'not_interested').length;
    return { name: company.name, interested, notInterested };
  });

  const interestPieData = [
    { name: 'Interested', value: totalInterested },
    { name: 'Not Interested', value: totalNotInterested },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Admin Dashboard</h1>
        <p className="text-muted-foreground mt-1">Overview of placement statistics</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map(s => (
          <div key={s.label} className="stat-card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">{s.label}</p>
                <p className="text-3xl font-bold text-foreground mt-1">{s.value}</p>
              </div>
              <s.icon className={`w-10 h-10 ${s.color} opacity-80`} />
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="stat-card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Total Interested</p>
              <p className="text-3xl font-bold text-foreground mt-1">{totalInterested}</p>
            </div>
            <ThumbsUp className="w-10 h-10 text-success opacity-80" />
          </div>
        </div>
        <div className="stat-card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Total Not Interested</p>
              <p className="text-3xl font-bold text-foreground mt-1">{totalNotInterested}</p>
            </div>
            <ThumbsDown className="w-10 h-10 text-destructive opacity-80" />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader><CardTitle className="text-base">Placement Willingness</CardTitle></CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={280}>
              <PieChart>
                <Pie data={willingData} cx="50%" cy="50%" outerRadius={100} dataKey="value" label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}>
                  {willingData.map((_, i) => <Cell key={i} fill={COLORS[i]} />)}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle className="text-base">Placed by Company Category</CardTitle></CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={categoryData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 13%, 91%)" />
                <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                <YAxis allowDecimals={false} />
                <Tooltip />
                <Bar dataKey="count" radius={[6, 6, 0, 0]}>
                  {categoryData.map((_, i) => <Cell key={i} fill={COLORS[i]} />)}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle className="text-base">Interest Overview</CardTitle></CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={280}>
              <PieChart>
                <Pie data={interestPieData} cx="50%" cy="50%" outerRadius={100} dataKey="value" label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}>
                  <Cell fill={COLORS[2]} />
                  <Cell fill={COLORS[4]} />
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle className="text-base">Interest by Company</CardTitle></CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={interestByCompany}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 13%, 91%)" />
                <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                <YAxis allowDecimals={false} />
                <Tooltip />
                <Legend />
                <Bar dataKey="interested" name="Interested" fill={COLORS[2]} radius={[6, 6, 0, 0]} />
                <Bar dataKey="notInterested" name="Not Interested" fill={COLORS[4]} radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default AdminDashboard;

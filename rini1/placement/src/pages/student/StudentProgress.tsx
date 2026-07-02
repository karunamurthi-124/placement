import { useData } from '@/contexts/DataContext';
import { useAuth } from '@/contexts/AuthContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const COLORS = ['hsl(217, 91%, 60%)', 'hsl(262, 83%, 58%)', 'hsl(142, 71%, 45%)', 'hsl(38, 92%, 50%)', 'hsl(0, 84%, 60%)'];

const StudentProgress = () => {
  const { students, applications, companies } = useData();
  const { user } = useAuth();
  const student = students.find(s => s.email === user?.email) || students[0];

  const studentApps = applications.filter(a => a.studentId === student?.id);

  const statusCounts = ['applied', 'shortlisted', 'selected', 'confirmed', 'rejected'].map(status => ({
    name: status.charAt(0).toUpperCase() + status.slice(1),
    value: studentApps.filter(a => a.status === status).length,
  })).filter(s => s.value > 0);

  const companyData = studentApps.map(app => {
    const company = companies.find(c => c.id === app.companyId);
    return { name: company?.name || 'Unknown', status: app.status };
  });

  const summaryPie = [
    { name: 'Attended', value: studentApps.length },
    { name: 'Selected', value: studentApps.filter(a => a.status === 'selected' || a.status === 'confirmed').length },
    { name: 'Pending', value: studentApps.filter(a => a.status === 'applied' || a.status === 'shortlisted').length },
  ].filter(s => s.value > 0);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Progress Analytics</h1>
        <p className="text-muted-foreground mt-1">Your placement journey at a glance</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="stat-card text-center">
          <p className="text-3xl font-bold text-primary">{studentApps.length}</p>
          <p className="text-sm text-muted-foreground">Companies Applied</p>
        </div>
        <div className="stat-card text-center">
          <p className="text-3xl font-bold text-success">{studentApps.filter(a => a.status === 'confirmed').length}</p>
          <p className="text-sm text-muted-foreground">Confirmed</p>
        </div>
        <div className="stat-card text-center">
          <p className="text-3xl font-bold text-warning">{studentApps.filter(a => a.status === 'selected').length}</p>
          <p className="text-sm text-muted-foreground">Selected (Pending)</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader><CardTitle className="text-base">Application Summary</CardTitle></CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={280}>
              <PieChart>
                <Pie data={summaryPie} cx="50%" cy="50%" outerRadius={100} dataKey="value" label={({ name, value }) => `${name}: ${value}`}>
                  {summaryPie.map((_, i) => <Cell key={i} fill={COLORS[i]} />)}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle className="text-base">Application Status Breakdown</CardTitle></CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={statusCounts}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 13%, 91%)" />
                <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                <YAxis allowDecimals={false} />
                <Tooltip />
                <Bar dataKey="value" radius={[6, 6, 0, 0]}>
                  {statusCounts.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {companyData.length > 0 && (
        <Card>
          <CardHeader><CardTitle className="text-base">Companies Applied To</CardTitle></CardHeader>
          <CardContent>
            <div className="space-y-3">
              {companyData.map((c, i) => (
                <div key={i} className="flex items-center justify-between p-3 rounded-lg bg-secondary/50">
                  <span className="font-medium text-foreground">{c.name}</span>
                  <span className={`text-sm font-medium capitalize ${
                    c.status === 'confirmed' ? 'text-success' : c.status === 'rejected' ? 'text-destructive' : 'text-info'
                  }`}>{c.status}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default StudentProgress;

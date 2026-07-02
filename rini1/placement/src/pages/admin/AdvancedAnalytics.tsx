import { useData } from '@/contexts/DataContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import type { Department } from '@/types';

const COLORS = ['hsl(217, 91%, 60%)', 'hsl(262, 83%, 58%)', 'hsl(142, 71%, 45%)', 'hsl(38, 92%, 50%)', 'hsl(0, 84%, 60%)'];
const DEPTS: Department[] = ['CSE', 'ECE', 'EEE', 'IT', 'AIDS'];

const AdvancedAnalytics = () => {
  const { students } = useData();
  const current = students.filter(s => s.year === 4);
  const prev = students.filter(s => s.year === 3);

  const deptPieData = DEPTS.map((dept, i) => ({
    name: dept,
    value: current.filter(s => s.department === dept).length,
    fill: COLORS[i],
  }));

  const deptCompare = DEPTS.map(dept => ({
    name: dept,
    placed: current.filter(s => s.department === dept && s.placementStatus === 'placed').length,
    notPlaced: current.filter(s => s.department === dept && s.placementStatus !== 'placed' && s.placementWilling).length,
  }));

  const yearCompare = [
    { name: '2023', placed: prev.filter(s => s.placementStatus === 'placed').length, total: prev.length },
    { name: '2024', placed: current.filter(s => s.placementStatus === 'placed').length, total: current.length },
  ];

  const placedVsNot = DEPTS.map(dept => ({
    name: dept,
    Placed: current.filter(s => s.department === dept && s.placementStatus === 'placed').length,
    'Not Placed': current.filter(s => s.department === dept && s.placementStatus !== 'placed').length,
  }));

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Advanced Analytics</h1>
        <p className="text-muted-foreground mt-1">Department-wise and year-wise analysis</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader><CardTitle className="text-base">Students by Department</CardTitle></CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie data={deptPieData} cx="50%" cy="50%" outerRadius={110} innerRadius={60} dataKey="value" label={({ name, value }) => `${name}: ${value}`}>
                  {deptPieData.map((entry, i) => <Cell key={i} fill={entry.fill} />)}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle className="text-base">Placed vs Not Placed by Department</CardTitle></CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={placedVsNot}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 13%, 91%)" />
                <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                <YAxis allowDecimals={false} />
                <Tooltip />
                <Legend />
                <Bar dataKey="Placed" fill={COLORS[2]} radius={[4, 4, 0, 0]} />
                <Bar dataKey="Not Placed" fill={COLORS[3]} radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle className="text-base">Department Comparison — Placed Count</CardTitle></CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={deptCompare}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 13%, 91%)" />
                <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                <YAxis allowDecimals={false} />
                <Tooltip />
                <Legend />
                <Bar dataKey="placed" fill={COLORS[0]} name="Placed" radius={[4, 4, 0, 0]} />
                <Bar dataKey="notPlaced" fill={COLORS[4]} name="Not Placed" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle className="text-base">Year-over-Year Comparison</CardTitle></CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={yearCompare}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 13%, 91%)" />
                <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                <YAxis allowDecimals={false} />
                <Tooltip />
                <Legend />
                <Bar dataKey="placed" fill={COLORS[0]} name="Placed" radius={[4, 4, 0, 0]} />
                <Bar dataKey="total" fill={COLORS[1]} name="Total" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default AdvancedAnalytics;

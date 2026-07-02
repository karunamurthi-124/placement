import { useData } from '@/contexts/DataContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { ThumbsUp, ThumbsDown, Building2, Download } from 'lucide-react';
import { useState } from 'react';

const StudentInterests = () => {
  const { companies, students, companyInterests } = useData();
  const [companyFilter, setCompanyFilter] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<string>('all');

  const enrichedInterests = companyInterests.map(interest => {
    const student = students.find(s => s.id === interest.studentId);
    const company = companies.find(c => c.id === interest.companyId);
    return { ...interest, studentName: student?.name || 'Unknown', studentEmail: student?.email || '', studentDept: student?.department || '', companyName: company?.name || 'Unknown' };
  });

  const filtered = enrichedInterests
    .filter(i => companyFilter === 'all' || i.companyId === companyFilter)
    .filter(i => statusFilter === 'all' || i.status === statusFilter);

  const interestedCount = companyInterests.filter(i => i.status === 'interested').length;
  const notInterestedCount = companyInterests.filter(i => i.status === 'not_interested').length;

  const downloadCSV = () => {
    const headers = ['Student', 'Email', 'Department', 'Company', 'Status', 'Date'];
    const rows = filtered.map(i => [
      i.studentName, i.studentEmail, i.studentDept, i.companyName,
      i.status === 'interested' ? 'Interested' : 'Not Interested',
      new Date(i.updatedAt).toLocaleDateString()
    ]);
    const csv = [headers, ...rows].map(r => r.map(c => `"${c}"`).join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = 'student_interests.csv'; a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Student Interests</h1>
          <p className="text-muted-foreground mt-1">View student interest selections for companies</p>
        </div>
        <Button onClick={downloadCSV} variant="outline" disabled={filtered.length === 0}>
          <Download className="w-4 h-4 mr-2" /> Export CSV
        </Button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <Building2 className="w-8 h-8 text-primary opacity-80" />
              <div>
                <p className="text-sm text-muted-foreground">Total Responses</p>
                <p className="text-2xl font-bold text-foreground">{companyInterests.length}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <ThumbsUp className="w-8 h-8 text-success opacity-80" />
              <div>
                <p className="text-sm text-muted-foreground">Interested</p>
                <p className="text-2xl font-bold text-foreground">{interestedCount}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <ThumbsDown className="w-8 h-8 text-destructive opacity-80" />
              <div>
                <p className="text-sm text-muted-foreground">Not Interested</p>
                <p className="text-2xl font-bold text-foreground">{notInterestedCount}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
            <CardTitle className="text-base">Interest Responses</CardTitle>
            <div className="flex gap-2">
              <Select value={companyFilter} onValueChange={setCompanyFilter}>
                <SelectTrigger className="w-[180px]"><SelectValue placeholder="All Companies" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Companies</SelectItem>
                  {companies.map(c => <SelectItem key={c.id} value={c.id}>{c.name}</SelectItem>)}
                </SelectContent>
              </Select>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-[160px]"><SelectValue placeholder="All Status" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="interested">Interested</SelectItem>
                  <SelectItem value="not_interested">Not Interested</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {filtered.length === 0 ? (
            <p className="text-center text-muted-foreground py-8">No interest responses yet. Students can express interest from the Companies page.</p>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Student</TableHead>
                  <TableHead>Department</TableHead>
                  <TableHead>Company</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Date</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filtered.map((item, idx) => (
                  <TableRow key={idx}>
                    <TableCell>
                      <div>
                        <p className="font-medium text-foreground">{item.studentName}</p>
                        <p className="text-xs text-muted-foreground">{item.studentEmail}</p>
                      </div>
                    </TableCell>
                    <TableCell><Badge variant="secondary">{item.studentDept}</Badge></TableCell>
                    <TableCell className="font-medium">{item.companyName}</TableCell>
                    <TableCell>
                      {item.status === 'interested' ? (
                        <Badge className="bg-success/10 text-success border-0"><ThumbsUp className="w-3 h-3 mr-1" /> Interested</Badge>
                      ) : (
                        <Badge className="bg-destructive/10 text-destructive border-0"><ThumbsDown className="w-3 h-3 mr-1" /> Not Interested</Badge>
                      )}
                    </TableCell>
                    <TableCell className="text-muted-foreground text-sm">{new Date(item.updatedAt).toLocaleDateString()}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default StudentInterests;

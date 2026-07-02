import { useState, useRef } from 'react';
import { useData } from '@/contexts/DataContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Plus, Upload, Download, Search, Pencil, Trash2, Filter, X } from 'lucide-react';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import type { Student, Department, PlacementStatus } from '@/types';

const departments: Department[] = ['CSE', 'ECE', 'EEE', 'IT', 'AIDS'];

interface CriteriaFilter {
  minCgpa: string;
  minLeetcode: string;
  minHackerrank: string;
  minInternships: string;
  minProjects: string;
  requiredLangs: string;
  placementWilling: string;
}

const emptyCriteria: CriteriaFilter = { minCgpa: '', minLeetcode: '', minHackerrank: '', minInternships: '', minProjects: '', requiredLangs: '', placementWilling: 'all' };

const StudentManagement = () => {
  const { students, addStudent, updateStudent, deleteStudent, importStudents } = useData();
  const [search, setSearch] = useState('');
  const [deptFilter, setDeptFilter] = useState<string>('all');
  const [yearFilter, setYearFilter] = useState<string>('all');
  const [addOpen, setAddOpen] = useState(false);
  const [editStudent, setEditStudent] = useState<Student | null>(null);
  const [filterOpen, setFilterOpen] = useState(false);
  const [criteria, setCriteria] = useState<CriteriaFilter>(emptyCriteria);
  const fileRef = useRef<HTMLInputElement>(null);

  const hasCriteria = Object.entries(criteria).some(([k, v]) => k === 'placementWilling' ? v !== 'all' : v !== '');

  const filtered = students
    .filter(s => yearFilter === 'all' || s.year === parseInt(yearFilter))
    .filter(s => deptFilter === 'all' || s.department === deptFilter)
    .filter(s => s.name.toLowerCase().includes(search.toLowerCase()) || s.email.toLowerCase().includes(search.toLowerCase()))
    .filter(s => {
      if (!hasCriteria) return true;
      if (criteria.minCgpa && s.cgpa < parseFloat(criteria.minCgpa)) return false;
      if (criteria.minLeetcode && s.leetcodeScore < parseInt(criteria.minLeetcode)) return false;
      if (criteria.minHackerrank && s.hackerrankScore < parseInt(criteria.minHackerrank)) return false;
      if (criteria.minInternships && s.internships < parseInt(criteria.minInternships)) return false;
      if (criteria.minProjects && s.projects < parseInt(criteria.minProjects)) return false;
      if (criteria.placementWilling === 'yes' && !s.placementWilling) return false;
      if (criteria.placementWilling === 'no' && s.placementWilling) return false;
      if (criteria.requiredLangs) {
        const langs = criteria.requiredLangs.split(',').map(l => l.trim().toLowerCase()).filter(Boolean);
        if (langs.length > 0 && !langs.some(lang => s.programmingLanguages.map(p => p.toLowerCase()).includes(lang))) return false;
      }
      return true;
    });

  const handleCSVUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (evt) => {
      const text = evt.target?.result as string;
      const lines = text.split('\n').filter(l => l.trim());
      if (lines.length < 2) return;
      const headers = lines[0].split(',').map(h => h.trim().toLowerCase());
      const newStudents: Student[] = [];
      for (let i = 1; i < lines.length; i++) {
        const vals = lines[i].split(',').map(v => v.trim());
        const get = (key: string) => vals[headers.indexOf(key)] || '';
        newStudents.push({
          id: crypto.randomUUID(),
          name: get('name') || get('name'),
          email: get('email'),
          department: (get('department') as Department) || 'CSE',
          cgpa: parseFloat(get('cgpa')) || 0,
          knownLanguages: (get('knownlanguages') || get('known_languages') || '').split(';').filter(Boolean),
          programmingLanguages: (get('programminglanguages') || get('programming_languages') || '').split(';').filter(Boolean),
          leetcodeScore: parseInt(get('leetcodescore') || get('leetcode_score')) || 0,
          hackerrankScore: parseInt(get('hackerrankscore') || get('hackerrank_score')) || 0,
          internships: parseInt(get('internships')) || 0,
          projects: parseInt(get('projects')) || 0,
          placementWilling: get('placementwilling') === 'true' || get('placement_willing') === 'true',
          placementStatus: (get('placementstatus') || get('placement_status') || 'not_placed') as PlacementStatus,
          year: parseInt(get('year')) || 4,
        });
      }
      importStudents(newStudents);
    };
    reader.readAsText(file);
    if (fileRef.current) fileRef.current.value = '';
  };

  const downloadCSV = () => {
    const headers = ['Name','Email','Department','CGPA','Known Languages','Programming Languages','LeetCode Score','HackerRank Score','Internships','Projects','Placement Willing','Placement Status','Company Placed','Company Category'];
    const rows = students.map(s => [s.name, s.email, s.department, s.cgpa, s.knownLanguages.join(';'), s.programmingLanguages.join(';'), s.leetcodeScore, s.hackerrankScore, s.internships, s.projects, s.placementWilling, s.placementStatus, s.companyPlaced || '', s.companyCategory || ''].join(','));
    const csv = [headers.join(','), ...rows].join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = 'students.csv'; a.click();
    URL.revokeObjectURL(url);
  };

  const statusBadge = (status: PlacementStatus) => {
    const map = { placed: 'bg-success/10 text-success', not_placed: 'bg-warning/10 text-warning', in_progress: 'bg-info/10 text-info' };
    return <Badge variant="outline" className={`${map[status]} border-0`}>{status.replace('_', ' ')}</Badge>;
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Student Management</h1>
          <p className="text-muted-foreground mt-1">{filtered.length} students</p>
        </div>
        <div className="flex gap-2">
          <input ref={fileRef} type="file" accept=".csv" className="hidden" onChange={handleCSVUpload} />
          <Button variant="outline" onClick={() => fileRef.current?.click()}><Upload className="w-4 h-4 mr-2" />Import CSV</Button>
          <Button variant="outline" onClick={downloadCSV}><Download className="w-4 h-4 mr-2" />Export</Button>
          <StudentFormDialog open={addOpen} onOpenChange={setAddOpen} onSave={(data) => { addStudent({ ...data, id: crypto.randomUUID() }); setAddOpen(false); }} trigger={<Button><Plus className="w-4 h-4 mr-2" />Add Student</Button>} />
        </div>
      </div>

      <div className="flex gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input placeholder="Search students..." value={search} onChange={e => setSearch(e.target.value)} className="pl-10" />
        </div>
        <Select value={deptFilter} onValueChange={setDeptFilter}>
          <SelectTrigger className="w-40"><SelectValue placeholder="Department" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Departments</SelectItem>
            {departments.map(d => <SelectItem key={d} value={d}>{d}</SelectItem>)}
          </SelectContent>
        </Select>
        <Select value={yearFilter} onValueChange={setYearFilter}>
          <SelectTrigger className="w-32"><SelectValue placeholder="Year" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Years</SelectItem>
            <SelectItem value="1">Year 1</SelectItem>
            <SelectItem value="2">Year 2</SelectItem>
            <SelectItem value="3">Year 3</SelectItem>
            <SelectItem value="4">Year 4</SelectItem>
          </SelectContent>
        </Select>
        <Button variant={hasCriteria ? 'default' : 'outline'} onClick={() => setFilterOpen(!filterOpen)}>
          <Filter className="w-4 h-4 mr-2" />Filter by Criteria
          {hasCriteria && <Badge variant="secondary" className="ml-2 bg-primary-foreground text-primary text-xs">{filtered.length}</Badge>}
        </Button>
        {hasCriteria && <Button variant="ghost" size="icon" onClick={() => setCriteria(emptyCriteria)}><X className="w-4 h-4" /></Button>}
      </div>

      {filterOpen && (
        <Card>
          <CardHeader className="pb-3"><CardTitle className="text-base">Company Criteria Filter</CardTitle></CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="space-y-1.5">
                <Label className="text-xs">Min CGPA</Label>
                <Input type="number" step="0.1" min="0" max="10" placeholder="e.g. 7.0" value={criteria.minCgpa} onChange={e => setCriteria(c => ({ ...c, minCgpa: e.target.value }))} />
              </div>
              <div className="space-y-1.5">
                <Label className="text-xs">Min LeetCode Score</Label>
                <Input type="number" placeholder="e.g. 200" value={criteria.minLeetcode} onChange={e => setCriteria(c => ({ ...c, minLeetcode: e.target.value }))} />
              </div>
              <div className="space-y-1.5">
                <Label className="text-xs">Min HackerRank Score</Label>
                <Input type="number" placeholder="e.g. 150" value={criteria.minHackerrank} onChange={e => setCriteria(c => ({ ...c, minHackerrank: e.target.value }))} />
              </div>
              <div className="space-y-1.5">
                <Label className="text-xs">Min Internships</Label>
                <Input type="number" placeholder="e.g. 1" value={criteria.minInternships} onChange={e => setCriteria(c => ({ ...c, minInternships: e.target.value }))} />
              </div>
              <div className="space-y-1.5">
                <Label className="text-xs">Min Projects</Label>
                <Input type="number" placeholder="e.g. 2" value={criteria.minProjects} onChange={e => setCriteria(c => ({ ...c, minProjects: e.target.value }))} />
              </div>
              <div className="space-y-1.5">
                <Label className="text-xs">Required Languages</Label>
                <Input placeholder="e.g. Python, Java" value={criteria.requiredLangs} onChange={e => setCriteria(c => ({ ...c, requiredLangs: e.target.value }))} />
              </div>
              <div className="space-y-1.5">
                <Label className="text-xs">Placement Willing</Label>
                <Select value={criteria.placementWilling} onValueChange={v => setCriteria(c => ({ ...c, placementWilling: v }))}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All</SelectItem>
                    <SelectItem value="yes">Willing</SelectItem>
                    <SelectItem value="no">Not Willing</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Year</TableHead>
                <TableHead>Dept</TableHead>
                <TableHead>CGPA</TableHead>
                <TableHead>LeetCode</TableHead>
                <TableHead>HackerRank</TableHead>
                <TableHead>Internships</TableHead>
                <TableHead>Willing</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map(s => (
                <TableRow key={s.id}>
                  <TableCell>
                    <div><p className="font-medium">{s.name}</p><p className="text-xs text-muted-foreground">{s.email}</p></div>
                  </TableCell>
                  <TableCell><Badge variant="outline" className="border-0 bg-accent text-accent-foreground">{s.year}</Badge></TableCell>
                  <TableCell><Badge variant="secondary">{s.department}</Badge></TableCell>
                  <TableCell className="font-mono">{s.cgpa}</TableCell>
                  <TableCell className="font-mono">{s.leetcodeScore}</TableCell>
                  <TableCell className="font-mono">{s.hackerrankScore}</TableCell>
                  <TableCell>{s.internships}</TableCell>
                  <TableCell><Badge variant="outline" className={`border-0 ${s.placementWilling ? 'bg-success/10 text-success' : 'bg-destructive/10 text-destructive'}`}>{s.placementWilling ? 'Yes' : 'No'}</Badge></TableCell>
                  <TableCell>{statusBadge(s.placementStatus)}</TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-1">
                      <StudentFormDialog
                        student={s}
                        open={editStudent?.id === s.id}
                        onOpenChange={(open) => setEditStudent(open ? s : null)}
                        onSave={(data) => { updateStudent(s.id, data); setEditStudent(null); }}
                        trigger={<Button variant="ghost" size="icon" onClick={() => setEditStudent(s)}><Pencil className="w-4 h-4" /></Button>}
                      />
                      <Button variant="ghost" size="icon" onClick={() => deleteStudent(s.id)}><Trash2 className="w-4 h-4 text-destructive" /></Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
};

interface StudentFormDialogProps {
  student?: Student;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSave: (data: Omit<Student, 'id'>) => void;
  trigger: React.ReactNode;
}

const StudentFormDialog = ({ student, open, onOpenChange, onSave, trigger }: StudentFormDialogProps) => {
  const [form, setForm] = useState({
    name: student?.name || '',
    email: student?.email || '',
    department: student?.department || 'CSE' as Department,
    year: student?.year || 4,
    cgpa: student?.cgpa || 0,
    knownLanguages: student?.knownLanguages?.join(', ') || '',
    programmingLanguages: student?.programmingLanguages?.join(', ') || '',
    leetcodeScore: student?.leetcodeScore || 0,
    hackerrankScore: student?.hackerrankScore || 0,
    internships: student?.internships || 0,
    projects: student?.projects || 0,
    placementWilling: student?.placementWilling ?? true,
    placementStatus: student?.placementStatus || 'not_placed' as PlacementStatus,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      ...form,
      knownLanguages: form.knownLanguages.split(',').map(s => s.trim()).filter(Boolean),
      programmingLanguages: form.programmingLanguages.split(',').map(s => s.trim()).filter(Boolean),
    });
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogTrigger asChild>{trigger}</DialogTrigger>
      <DialogContent className="max-w-lg max-h-[90vh] overflow-y-auto">
        <DialogHeader><DialogTitle>{student ? 'Edit Student' : 'Add Student'}</DialogTitle></DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2"><Label>Name</Label><Input value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} required /></div>
            <div className="space-y-2"><Label>Email</Label><Input type="email" value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} required /></div>
            <div className="space-y-2">
              <Label>Department</Label>
              <Select value={form.department} onValueChange={v => setForm(f => ({ ...f, department: v as Department }))}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>{departments.map(d => <SelectItem key={d} value={d}>{d}</SelectItem>)}</SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Year</Label>
              <Select value={String(form.year)} onValueChange={v => setForm(f => ({ ...f, year: parseInt(v) }))}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="1">Year 1</SelectItem>
                  <SelectItem value="2">Year 2</SelectItem>
                  <SelectItem value="3">Year 3</SelectItem>
                  <SelectItem value="4">Year 4</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2"><Label>CGPA</Label><Input type="number" step="0.1" min="0" max="10" value={form.cgpa} onChange={e => setForm(f => ({ ...f, cgpa: parseFloat(e.target.value) }))} /></div>
            <div className="space-y-2"><Label>LeetCode Score</Label><Input type="number" value={form.leetcodeScore} onChange={e => setForm(f => ({ ...f, leetcodeScore: parseInt(e.target.value) }))} /></div>
            <div className="space-y-2"><Label>HackerRank Score</Label><Input type="number" value={form.hackerrankScore} onChange={e => setForm(f => ({ ...f, hackerrankScore: parseInt(e.target.value) }))} /></div>
            <div className="space-y-2"><Label>Internships</Label><Input type="number" value={form.internships} onChange={e => setForm(f => ({ ...f, internships: parseInt(e.target.value) }))} /></div>
            <div className="space-y-2"><Label>Projects</Label><Input type="number" value={form.projects} onChange={e => setForm(f => ({ ...f, projects: parseInt(e.target.value) }))} /></div>
          </div>
          <div className="space-y-2"><Label>Known Languages (comma-separated)</Label><Input value={form.knownLanguages} onChange={e => setForm(f => ({ ...f, knownLanguages: e.target.value }))} /></div>
          <div className="space-y-2"><Label>Programming Languages (comma-separated)</Label><Input value={form.programmingLanguages} onChange={e => setForm(f => ({ ...f, programmingLanguages: e.target.value }))} /></div>
          <div className="space-y-2">
            <Label>Placement Status</Label>
            <Select value={form.placementStatus} onValueChange={v => setForm(f => ({ ...f, placementStatus: v as PlacementStatus }))}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="placed">Placed</SelectItem>
                <SelectItem value="not_placed">Not Placed</SelectItem>
                <SelectItem value="in_progress">In Progress</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="flex items-center gap-2">
            <input type="checkbox" checked={form.placementWilling} onChange={e => setForm(f => ({ ...f, placementWilling: e.target.checked }))} id="willing" className="rounded" />
            <Label htmlFor="willing">Willing for Placement</Label>
          </div>
          <Button type="submit" className="w-full">{student ? 'Update' : 'Add'} Student</Button>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default StudentManagement;

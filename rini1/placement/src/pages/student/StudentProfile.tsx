import { useState } from 'react';
import { useData } from '@/contexts/DataContext';
import { useAuth } from '@/contexts/AuthContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { BookOpen, Code, Trophy, Briefcase, FolderGit2, Pencil } from 'lucide-react';
import { toast } from 'sonner';
import type { Department } from '@/types';

const departments: Department[] = ['CSE', 'ECE', 'EEE', 'IT', 'AIDS'];

const StudentProfile = () => {
  const { students, updateStudent } = useData();
  const { user } = useAuth();
  const student = students.find(s => s.email === user?.email) || students[0];
  const [editOpen, setEditOpen] = useState(false);

  const [form, setForm] = useState({
    name: '',
    department: '' as Department,
    year: '',
    cgpa: '',
    leetcodeScore: '',
    hackerrankScore: '',
    internships: '',
    projects: '',
    knownLanguages: '',
    programmingLanguages: '',
    placementWilling: true,
  });

  if (!student) return <p className="text-muted-foreground">No student data found.</p>;

  const openEdit = () => {
    setForm({
      name: student.name,
      department: student.department,
      year: String(student.year),
      cgpa: String(student.cgpa),
      leetcodeScore: String(student.leetcodeScore),
      hackerrankScore: String(student.hackerrankScore),
      internships: String(student.internships),
      projects: String(student.projects),
      knownLanguages: student.knownLanguages.join(', '),
      programmingLanguages: student.programmingLanguages.join(', '),
      placementWilling: student.placementWilling,
    });
    setEditOpen(true);
  };

  const handleSave = () => {
    updateStudent(student.id, {
      name: form.name,
      department: form.department,
      year: parseInt(form.year) || 4,
      cgpa: parseFloat(form.cgpa) || 0,
      leetcodeScore: parseInt(form.leetcodeScore) || 0,
      hackerrankScore: parseInt(form.hackerrankScore) || 0,
      internships: parseInt(form.internships) || 0,
      projects: parseInt(form.projects) || 0,
      knownLanguages: form.knownLanguages.split(',').map(s => s.trim()).filter(Boolean),
      programmingLanguages: form.programmingLanguages.split(',').map(s => s.trim()).filter(Boolean),
      placementWilling: form.placementWilling,
    });
    setEditOpen(false);
    toast.success('Profile updated successfully!');
  };

  const infoCards = [
    { label: 'CGPA', value: student.cgpa.toFixed(1), icon: BookOpen },
    { label: 'LeetCode', value: student.leetcodeScore, icon: Code },
    { label: 'HackerRank', value: student.hackerrankScore, icon: Trophy },
    { label: 'Internships', value: student.internships, icon: Briefcase },
    { label: 'Projects', value: student.projects, icon: FolderGit2 },
  ];

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">My Profile</h1>
          <p className="text-muted-foreground mt-1">Your placement profile details</p>
        </div>
        <Button onClick={openEdit} className="gap-2">
          <Pencil className="w-4 h-4" /> Edit Profile
        </Button>
      </div>

      <Card>
        <CardContent className="p-6">
          <div className="flex items-start gap-6">
            <div className="w-20 h-20 rounded-2xl gradient-primary flex items-center justify-center text-2xl font-bold text-primary-foreground">
              {student.name.split(' ').map(n => n[0]).join('')}
            </div>
            <div className="flex-1 space-y-2">
              <h2 className="text-xl font-bold text-foreground">{student.name}</h2>
              <p className="text-muted-foreground">{student.email}</p>
              <div className="flex gap-2 flex-wrap">
                <Badge variant="secondary">{student.department}</Badge>
                <Badge className={student.placementStatus === 'placed' ? 'bg-success/10 text-success border-0' : 'bg-warning/10 text-warning border-0'} variant="outline">
                  {student.placementStatus.replace('_', ' ')}
                </Badge>
                {student.companyPlaced && <Badge className="bg-primary/10 text-primary border-0" variant="outline">{student.companyPlaced}</Badge>}
                <Badge variant={student.placementWilling ? 'default' : 'secondary'}>
                  {student.placementWilling ? 'Willing' : 'Not Willing'}
                </Badge>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
        {infoCards.map(c => (
          <div key={c.label} className="stat-card text-center">
            <c.icon className="w-6 h-6 text-primary mx-auto mb-2" />
            <p className="text-2xl font-bold text-foreground">{c.value}</p>
            <p className="text-xs text-muted-foreground mt-1">{c.label}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader><CardTitle className="text-base">Known Languages</CardTitle></CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2">
              {student.knownLanguages.map(l => <Badge key={l} variant="secondary">{l}</Badge>)}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle className="text-base">Programming Languages</CardTitle></CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2">
              {student.programmingLanguages.map(l => <Badge key={l} className="bg-primary/10 text-primary border-0" variant="outline">{l}</Badge>)}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Edit Profile Dialog */}
      <Dialog open={editOpen} onOpenChange={setEditOpen}>
        <DialogContent className="max-w-lg max-h-[85vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Edit Profile</DialogTitle>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label>Name</Label>
              <Input value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} />
            </div>
            <div className="grid gap-2">
              <Label>Department</Label>
              <Select value={form.department} onValueChange={v => setForm(f => ({ ...f, department: v as Department }))}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  {departments.map(d => <SelectItem key={d} value={d}>{d}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
            <div className="grid gap-2">
              <Label>Year</Label>
              <Select value={form.year} onValueChange={v => setForm(f => ({ ...f, year: v }))}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="1">Year 1</SelectItem>
                  <SelectItem value="2">Year 2</SelectItem>
                  <SelectItem value="3">Year 3</SelectItem>
                  <SelectItem value="4">Year 4</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label>CGPA</Label>
                <Input type="number" step="0.1" min="0" max="10" value={form.cgpa} onChange={e => setForm(f => ({ ...f, cgpa: e.target.value }))} />
              </div>
              <div className="grid gap-2">
                <Label>LeetCode Score</Label>
                <Input type="number" min="0" value={form.leetcodeScore} onChange={e => setForm(f => ({ ...f, leetcodeScore: e.target.value }))} />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label>HackerRank Score</Label>
                <Input type="number" min="0" value={form.hackerrankScore} onChange={e => setForm(f => ({ ...f, hackerrankScore: e.target.value }))} />
              </div>
              <div className="grid gap-2">
                <Label>Internships</Label>
                <Input type="number" min="0" value={form.internships} onChange={e => setForm(f => ({ ...f, internships: e.target.value }))} />
              </div>
            </div>
            <div className="grid gap-2">
              <Label>Projects</Label>
              <Input type="number" min="0" value={form.projects} onChange={e => setForm(f => ({ ...f, projects: e.target.value }))} />
            </div>
            <div className="grid gap-2">
              <Label>Known Languages (comma-separated)</Label>
              <Input value={form.knownLanguages} onChange={e => setForm(f => ({ ...f, knownLanguages: e.target.value }))} placeholder="English, Hindi, Tamil" />
            </div>
            <div className="grid gap-2">
              <Label>Programming Languages (comma-separated)</Label>
              <Input value={form.programmingLanguages} onChange={e => setForm(f => ({ ...f, programmingLanguages: e.target.value }))} placeholder="Python, Java, C++" />
            </div>
            <div className="flex items-center gap-3">
              <Label>Placement Willing</Label>
              <Select value={form.placementWilling ? 'yes' : 'no'} onValueChange={v => setForm(f => ({ ...f, placementWilling: v === 'yes' }))}>
                <SelectTrigger className="w-24"><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="yes">Yes</SelectItem>
                  <SelectItem value="no">No</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setEditOpen(false)}>Cancel</Button>
            <Button onClick={handleSave}>Save Changes</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default StudentProfile;

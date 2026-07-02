import { useData } from '@/contexts/DataContext';
import { useAuth } from '@/contexts/AuthContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { CheckCircle, XCircle, Calendar, Building2, ThumbsUp, ThumbsDown } from 'lucide-react';

const CompanyDashboard = () => {
  const { companies, students, setCompanyInterest, getStudentInterest } = useData();
  const { user } = useAuth();
  const student = students.find(s => s.email === user?.email) || students[0];

  const handleInterest = (companyId: string, status: 'interested' | 'not_interested') => {
    if (!student) return;
    const current = getStudentInterest(student.id, companyId);
    setCompanyInterest(student.id, companyId, current === status ? null : status);
  };

  const isEligible = (companyId: string) => {
    const company = companies.find(c => c.id === companyId);
    if (!company || !student) return false;
    if (student.cgpa < company.minCgpa) return false;
    if (student.leetcodeScore < company.minLeetcodeScore) return false;
    if (student.hackerrankScore < company.minHackerrankScore) return false;
    if (student.internships < company.minInternships) return false;
    if (student.projects < company.minProjects) return false;
    return company.requiredProgrammingLanguages.some(lang => student.programmingLanguages.includes(lang));
  };

  const statusColors = { upcoming: 'bg-info/10 text-info', completed: 'bg-muted text-muted-foreground', ongoing: 'bg-success/10 text-success' };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Companies</h1>
        <p className="text-muted-foreground mt-1">View upcoming companies and your eligibility</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {companies.map(company => {
          const eligible = isEligible(company.id);
          const interest = student ? getStudentInterest(student.id, company.id) : null;
          return (
            <Card key={company.id} className={`transition-all ${eligible ? 'border-success/30 hover:border-success/50' : 'border-border hover:border-border'}`}>
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="text-lg">{company.name}</CardTitle>
                    <div className="flex items-center gap-2 mt-1">
                      <Badge variant="secondary">{company.category}</Badge>
                      <Badge variant="outline" className={`border-0 ${statusColors[company.status]}`}>{company.status}</Badge>
                    </div>
                  </div>
                  {eligible ? (
                    <div className="flex items-center gap-1 text-success text-sm font-medium"><CheckCircle className="w-5 h-5" /> Eligible</div>
                  ) : (
                    <div className="flex items-center gap-1 text-destructive text-sm font-medium"><XCircle className="w-5 h-5" /> Not Eligible</div>
                  )}
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div className="flex items-center gap-2 text-muted-foreground"><Calendar className="w-4 h-4" />{new Date(company.visitDate).toLocaleDateString()}</div>
                  <div className="flex items-center gap-2 text-muted-foreground"><Building2 className="w-4 h-4" />{company.category}</div>
                </div>
                <div className="mt-4 p-3 rounded-lg bg-secondary/50 space-y-1 text-xs text-muted-foreground">
                  <p><span className="font-medium text-foreground">Min CGPA:</span> {company.minCgpa} {student && (student.cgpa >= company.minCgpa ? '✓' : '✗')}</p>
                  <p><span className="font-medium text-foreground">LeetCode:</span> ≥{company.minLeetcodeScore} {student && (student.leetcodeScore >= company.minLeetcodeScore ? '✓' : '✗')}</p>
                  <p><span className="font-medium text-foreground">Languages:</span> {company.requiredProgrammingLanguages.join(', ')}</p>
                </div>
                <div className="mt-4 flex gap-2">
                  <Button
                    size="sm"
                    variant={interest === 'interested' ? 'default' : 'outline'}
                    className={interest === 'interested' ? 'bg-success hover:bg-success/90 text-success-foreground' : ''}
                    onClick={() => handleInterest(company.id, 'interested')}
                  >
                    <ThumbsUp className="w-4 h-4 mr-1" /> Interested
                  </Button>
                  <Button
                    size="sm"
                    variant={interest === 'not_interested' ? 'default' : 'outline'}
                    className={interest === 'not_interested' ? 'bg-destructive hover:bg-destructive/90 text-destructive-foreground' : ''}
                    onClick={() => handleInterest(company.id, 'not_interested')}
                  >
                    <ThumbsDown className="w-4 h-4 mr-1" /> Not Interested
                  </Button>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
};

export default CompanyDashboard;

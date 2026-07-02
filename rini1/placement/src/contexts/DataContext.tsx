import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import type { Student, Company, Application, CompanyInterest } from '@/types';
import { studentAPI, companyAPI, applicationAPI, interestAPI } from '@/services/api';
import { toast } from 'sonner';

interface DataContextType {
  students: Student[];
  companies: Company[];
  applications: Application[];
  companyInterests: CompanyInterest[];
  isLoading: boolean;
  addStudent: (student: Omit<Student, 'id'> & { id?: string }) => void;
  updateStudent: (id: string, data: Partial<Student>) => void;
  deleteStudent: (id: string) => void;
  importStudents: (newStudents: Student[]) => void;
  addCompany: (company: Omit<Company, 'id'>) => void;
  filterEligibleStudents: (companyId: string) => Student[];
  setCompanyInterest: (studentId: string, companyId: string, status: 'interested' | 'not_interested' | null) => void;
  getStudentInterest: (studentId: string, companyId: string) => 'interested' | 'not_interested' | null;
  refresh: () => void;
}

const DataContext = createContext<DataContextType | null>(null);

export function DataProvider({ children }: { children: React.ReactNode }) {
  const [students, setStudents] = useState<Student[]>([]);
  const [companies, setCompanies] = useState<Company[]>([]);
  const [applications, setApplications] = useState<Application[]>([]);
  const [companyInterests, setCompanyInterests] = useState<CompanyInterest[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const loadAll = useCallback(async () => {
    setIsLoading(true);
    try {
      const [s, c, a, i] = await Promise.all([
        studentAPI.getAll(),
        companyAPI.getAll(),
        applicationAPI.getAll(),
        interestAPI.getAll(),
      ]);
      setStudents(s);
      setCompanies(c);
      setApplications(a);
      setCompanyInterests(i);
    } catch (err: any) {
      console.error('Failed to load data from the backend:', err);
      toast.error(err?.message || 'Could not connect to the server. Is the backend running?');
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadAll();
  }, [loadAll]);

  const addStudent = (student: Omit<Student, 'id'> & { id?: string }) => {
    const { id, ...payload } = student;
    studentAPI
      .create(payload)
      .then((created) => setStudents((prev) => [...prev, created]))
      .catch((err) => toast.error(err?.message || 'Failed to add student'));
  };

  const updateStudent = (id: string, data: Partial<Student>) => {
    studentAPI
      .update(id, data)
      .then((updated) => setStudents((prev) => prev.map((s) => (s.id === id ? updated : s))))
      .catch((err) => toast.error(err?.message || 'Failed to update student'));
  };

  const deleteStudent = (id: string) => {
    studentAPI
      .remove(id)
      .then(() => setStudents((prev) => prev.filter((s) => s.id !== id)))
      .catch((err) => toast.error(err?.message || 'Failed to delete student'));
  };

  const importStudents = (newStudents: Student[]) => {
    Promise.all(newStudents.map(({ id, ...rest }) => studentAPI.create(rest)))
      .then((created) => setStudents((prev) => [...prev, ...created]))
      .catch((err) => toast.error(err?.message || 'Failed to import students'));
  };

  const addCompany = (company: Omit<Company, 'id'>) => {
    companyAPI
      .create(company)
      .then((created) => setCompanies((prev) => [...prev, created]))
      .catch((err) => toast.error(err?.message || 'Failed to add company'));
  };

  const getStudentInterest = (studentId: string, companyId: string): 'interested' | 'not_interested' | null => {
    const found = companyInterests.find((i) => i.studentId === studentId && i.companyId === companyId);
    return found?.status || null;
  };

  const setCompanyInterest = (studentId: string, companyId: string, status: 'interested' | 'not_interested' | null) => {
    const existing = companyInterests.find((i) => i.studentId === studentId && i.companyId === companyId);

    if (status === null) {
      if (!existing) return;
      interestAPI
        .remove(existing.id)
        .then(() => setCompanyInterests((prev) => prev.filter((i) => i.id !== existing.id)))
        .catch((err) => toast.error(err?.message || 'Failed to update interest'));
      return;
    }

    interestAPI
      .upsert(studentId, companyId, status)
      .then((updated) =>
        setCompanyInterests((prev) => [...prev.filter((i) => i.id !== existing?.id), updated])
      )
      .catch((err) => toast.error(err?.message || 'Failed to update interest'));
  };

  const filterEligibleStudents = (companyId: string): Student[] => {
    const company = companies.find((c) => c.id === companyId);
    if (!company) return [];
    return students.filter((s) => {
      if (!s.placementWilling) return false;
      if (s.cgpa < company.minCgpa) return false;
      if (s.leetcodeScore < company.minLeetcodeScore) return false;
      if (s.hackerrankScore < company.minHackerrankScore) return false;
      if (s.internships < company.minInternships) return false;
      if (s.projects < company.minProjects) return false;
      const hasRequiredLangs = company.requiredProgrammingLanguages.some((lang) =>
        s.programmingLanguages.includes(lang)
      );
      if (!hasRequiredLangs) return false;
      return true;
    });
  };

  return (
    <DataContext.Provider
      value={{
        students,
        companies,
        applications,
        companyInterests,
        isLoading,
        addStudent,
        updateStudent,
        deleteStudent,
        importStudents,
        addCompany,
        filterEligibleStudents,
        setCompanyInterest,
        getStudentInterest,
        refresh: loadAll,
      }}
    >
      {children}
    </DataContext.Provider>
  );
}

export function useData() {
  const context = useContext(DataContext);
  if (!context) throw new Error('useData must be used within DataProvider');
  return context;
}

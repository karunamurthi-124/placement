export type UserRole = 'admin' | 'student';

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
}

export interface Student {
  id: string;
  name: string;
  email: string;
  department: Department;
  cgpa: number;
  knownLanguages: string[];
  programmingLanguages: string[];
  leetcodeScore: number;
  hackerrankScore: number;
  internships: number;
  projects: number;
  placementWilling: boolean;
  placementStatus: PlacementStatus;
  companyPlaced?: string;
  companyCategory?: CompanyCategory;
  year: number;
}

export type Department = 'CSE' | 'ECE' | 'EEE' | 'IT' | 'AIDS';
export type PlacementStatus = 'placed' | 'not_placed' | 'in_progress';
export type CompanyCategory = 'MNC' | 'Startup' | 'Product-based' | 'Service-based';

export interface Company {
  id: string;
  name: string;
  category: CompanyCategory;
  minCgpa: number;
  requiredLanguages: string[];
  requiredProgrammingLanguages: string[];
  minLeetcodeScore: number;
  minHackerrankScore: number;
  minInternships: number;
  minProjects: number;
  visitDate: string;
  status: 'upcoming' | 'completed' | 'ongoing';
}

export interface Application {
  id: string;
  studentId: string;
  companyId: string;
  status: 'applied' | 'shortlisted' | 'selected' | 'rejected' | 'confirmed';
  appliedDate: string;
}

export interface CompanyInterest {
  id: string;
  studentId: string;
  companyId: string;
  status: 'interested' | 'not_interested';
  updatedAt: string;
}

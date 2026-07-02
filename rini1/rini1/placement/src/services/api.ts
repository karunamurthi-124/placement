/**
 * API Service — connects the React frontend to the Express + MongoDB backend.
 *
 * The backend exposes plain Mongo documents (with `_id`, and populated
 * `student` / `company` refs on Applications & CompanyInterests). The
 * `map*` helpers below convert those into the flat shapes the rest of the
 * frontend already expects (see src/types/index.ts), so nothing else in
 * the app needs to know it's talking to MongoDB.
 */
import type { Student, Company, Application, CompanyInterest, User, UserRole } from '@/types';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export class ApiError extends Error {
  status: number;
  code?: string;
  constructor(message: string, status: number, code?: string) {
    super(message);
    this.status = status;
    this.code = code;
  }
}

async function apiRequest<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
  let res: Response;
  try {
    res = await fetch(`${API_BASE_URL}${endpoint}`, {
      headers: { 'Content-Type': 'application/json', ...options.headers },
      ...options,
    });
  } catch {
    throw new ApiError(
      `Could not reach the server at ${API_BASE_URL}. Is the backend running?`,
      0
    );
  }

  let body: any = null;
  try {
    body = await res.json();
  } catch {
    // No JSON body (e.g. 204 No Content) — that's fine.
  }

  if (!res.ok) {
    throw new ApiError(body?.message || `Request failed (${res.status})`, res.status, body?.code);
  }

  return body as T;
}

// ============== Mongo doc -> frontend type mapping ==============

// Mongoose refs are either a raw ObjectId string, or a populated document.
const refId = (value: any): string => (!value ? '' : typeof value === 'string' ? value : value._id);

function mapStudent(doc: any): Student {
  return {
    id: doc._id,
    name: doc.name,
    email: doc.email,
    department: doc.department,
    year: doc.year,
    cgpa: doc.cgpa,
    knownLanguages: doc.knownLanguages ?? [],
    programmingLanguages: doc.programmingLanguages ?? [],
    leetcodeScore: doc.leetcodeScore ?? 0,
    hackerrankScore: doc.hackerrankScore ?? 0,
    internships: doc.internships ?? 0,
    projects: doc.projects ?? 0,
    placementWilling: doc.placementWilling,
    placementStatus: doc.placementStatus,
    companyPlaced: doc.companyPlaced ?? undefined,
    companyCategory: doc.companyCategory ?? undefined,
  };
}

function mapCompany(doc: any): Company {
  return {
    id: doc._id,
    name: doc.name,
    category: doc.category,
    minCgpa: doc.minCgpa,
    requiredLanguages: doc.requiredLanguages ?? [],
    requiredProgrammingLanguages: doc.requiredProgrammingLanguages ?? [],
    minLeetcodeScore: doc.minLeetcodeScore ?? 0,
    minHackerrankScore: doc.minHackerrankScore ?? 0,
    minInternships: doc.minInternships ?? 0,
    minProjects: doc.minProjects ?? 0,
    visitDate: doc.visitDate,
    status: doc.status,
  };
}

function mapApplication(doc: any): Application {
  return {
    id: doc._id,
    studentId: refId(doc.student),
    companyId: refId(doc.company),
    status: doc.status,
    appliedDate: doc.appliedDate,
  };
}

function mapInterest(doc: any): CompanyInterest {
  return {
    id: doc._id,
    studentId: refId(doc.student),
    companyId: refId(doc.company),
    status: doc.status,
    updatedAt: doc.updatedAt,
  };
}

// ============== Students ==============
export const studentAPI = {
  getAll: async (): Promise<Student[]> => (await apiRequest<any[]>('/students')).map(mapStudent),
  create: async (data: Omit<Student, 'id'>): Promise<Student> =>
    mapStudent(await apiRequest<any>('/students', { method: 'POST', body: JSON.stringify(data) })),
  update: async (id: string, data: Partial<Student>): Promise<Student> =>
    mapStudent(await apiRequest<any>(`/students/${id}`, { method: 'PUT', body: JSON.stringify(data) })),
  remove: (id: string): Promise<void> => apiRequest(`/students/${id}`, { method: 'DELETE' }),
};

// ============== Companies ==============
export const companyAPI = {
  getAll: async (): Promise<Company[]> => (await apiRequest<any[]>('/companies')).map(mapCompany),
  create: async (data: Omit<Company, 'id'>): Promise<Company> =>
    mapCompany(await apiRequest<any>('/companies', { method: 'POST', body: JSON.stringify(data) })),
  update: async (id: string, data: Partial<Company>): Promise<Company> =>
    mapCompany(await apiRequest<any>(`/companies/${id}`, { method: 'PUT', body: JSON.stringify(data) })),
  remove: (id: string): Promise<void> => apiRequest(`/companies/${id}`, { method: 'DELETE' }),
};

// ============== Applications ==============
export const applicationAPI = {
  getAll: async (): Promise<Application[]> => (await apiRequest<any[]>('/applications')).map(mapApplication),
};

// ============== Company Interests ==============
export const interestAPI = {
  getAll: async (): Promise<CompanyInterest[]> => (await apiRequest<any[]>('/interests')).map(mapInterest),
  upsert: async (studentId: string, companyId: string, status: 'interested' | 'not_interested'): Promise<CompanyInterest> =>
    mapInterest(
      await apiRequest<any>('/interests', {
        method: 'POST',
        body: JSON.stringify({ student: studentId, company: companyId, status }),
      })
    ),
  remove: (id: string): Promise<void> => apiRequest(`/interests/${id}`, { method: 'DELETE' }),
};

// ============== Auth ==============
export const authAPI = {
  login: (email: string, password: string, role?: string): Promise<User> =>
    apiRequest<User>('/auth/login', { method: 'POST', body: JSON.stringify({ email, password, role }) }),
  register: (email: string, name: string, password: string, role: UserRole): Promise<User> =>
    apiRequest<User>('/auth/register', { method: 'POST', body: JSON.stringify({ email, name, password, role }) }),
};

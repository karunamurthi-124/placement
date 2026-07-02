/**
 * API Service for Frontend Integration
 * Copy this file to your React project: src/services/api.ts
 */

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

// Helper function for API requests
async function apiCall(endpoint: string, options: RequestInit = {}) {
  const url = `${API_BASE_URL}${endpoint}`;
  
  try {
    const response = await fetch(url, {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    });

    if (!response.ok) {
      throw new Error(`API Error: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error('API call failed:', error);
    throw error;
  }
}

// ============== STUDENTS API ==============
export const studentAPI = {
  getAll: () => apiCall('/students'),
  getById: (id: string) => apiCall(`/students/${id}`),
  create: (data: any) => apiCall('/students', {
    method: 'POST',
    body: JSON.stringify(data),
  }),
  update: (id: string, data: any) => apiCall(`/students/${id}`, {
    method: 'PUT',
    body: JSON.stringify(data),
  }),
  delete: (id: string) => apiCall(`/students/${id}`, {
    method: 'DELETE',
  }),
  getByDepartment: (department: string) => apiCall(`/students/department/${department}`),
  getPlacedStudents: () => apiCall('/students/status/placed'),
};

// ============== COMPANIES API ==============
export const companyAPI = {
  getAll: () => apiCall('/companies'),
  getById: (id: string) => apiCall(`/companies/${id}`),
  create: (data: any) => apiCall('/companies', {
    method: 'POST',
    body: JSON.stringify(data),
  }),
  update: (id: string, data: any) => apiCall(`/companies/${id}`, {
    method: 'PUT',
    body: JSON.stringify(data),
  }),
  delete: (id: string) => apiCall(`/companies/${id}`, {
    method: 'DELETE',
  }),
  getByCategory: (category: string) => apiCall(`/companies/category/${category}`),
  getUpcoming: () => apiCall('/companies/status/upcoming'),
};

// ============== APPLICATIONS API ==============
export const applicationAPI = {
  getAll: () => apiCall('/applications'),
  getById: (id: string) => apiCall(`/applications/${id}`),
  create: (data: any) => apiCall('/applications', {
    method: 'POST',
    body: JSON.stringify(data),
  }),
  update: (id: string, data: any) => apiCall(`/applications/${id}`, {
    method: 'PUT',
    body: JSON.stringify(data),
  }),
  delete: (id: string) => apiCall(`/applications/${id}`, {
    method: 'DELETE',
  }),
  getByStudent: (studentId: string) => apiCall(`/applications/student/${studentId}`),
  getByCompany: (companyId: string) => apiCall(`/applications/company/${companyId}`),
  getByStatus: (status: string) => apiCall(`/applications/status/${status}`),
};

// ============== INTERESTS API ==============
export const interestAPI = {
  getAll: () => apiCall('/interests'),
  getByStudent: (studentId: string) => apiCall(`/interests/student/${studentId}`),
  getByCompany: (companyId: string) => apiCall(`/interests/company/${companyId}`),
  create: (data: any) => apiCall('/interests', {
    method: 'POST',
    body: JSON.stringify(data),
  }),
  update: (id: string, data: any) => apiCall(`/interests/${id}`, {
    method: 'PUT',
    body: JSON.stringify(data),
  }),
  delete: (id: string) => apiCall(`/interests/${id}`, {
    method: 'DELETE',
  }),
};

// ============== AUTHENTICATION API ==============
export const authAPI = {
  register: (data: any) => apiCall('/auth/register', {
    method: 'POST',
    body: JSON.stringify(data),
  }),
  login: (data: any) => apiCall('/auth/login', {
    method: 'POST',
    body: JSON.stringify(data),
  }),
  getProfile: (id: string) => apiCall(`/auth/profile/${id}`),
};

// ============== ANALYTICS API ==============
export const analyticsAPI = {
  getStats: () => apiCall('/analytics/stats'),
  getDepartmentStats: () => apiCall('/analytics/stats/department'),
  getCompanyStats: () => apiCall('/analytics/stats/companies'),
  getYearStats: () => apiCall('/analytics/stats/year'),
  getTopCompanies: () => apiCall('/analytics/stats/top-companies'),
};

export default {
  studentAPI,
  companyAPI,
  applicationAPI,
  interestAPI,
  authAPI,
  analyticsAPI,
};

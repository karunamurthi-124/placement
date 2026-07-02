# Frontend Integration Guide

## 🔗 Connecting React Frontend to Backend API

### Step 1: Setup API Service

Create `placement/src/services/api.ts`:

```typescript
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

async function apiCall(endpoint: string, options: RequestInit = {}) {
  const url = `${API_BASE_URL}${endpoint}`;
  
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
}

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
  delete: (id: string) => apiCall(`/students/${id}`, { method: 'DELETE' }),
};

export const companyAPI = {
  getAll: () => apiCall('/companies'),
  getById: (id: string) => apiCall(`/companies/${id}`),
  getUpcoming: () => apiCall('/companies/status/upcoming'),
};

export const applicationAPI = {
  getAll: () => apiCall('/applications'),
  getByStudent: (studentId: string) => apiCall(`/applications/student/${studentId}`),
  getByCompany: (companyId: string) => apiCall(`/applications/company/${companyId}`),
};

export const analyticsAPI = {
  getStats: () => apiCall('/analytics/stats'),
  getDepartmentStats: () => apiCall('/analytics/stats/department'),
  getYearStats: () => apiCall('/analytics/stats/year'),
};
```

### Step 2: Update Frontend .env

Add to `placement/.env`:
```
VITE_API_URL=http://localhost:5000/api
```

### Step 3: Use in Components

#### AdminDashboard Example
```typescript
import { useEffect, useState } from 'react';
import { studentAPI, companyAPI, analyticsAPI } from '@/services/api';

export default function AdminDashboard() {
  const [students, setStudents] = useState([]);
  const [companies, setCompanies] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [studentsData, companiesData, statsData] = await Promise.all([
          studentAPI.getAll(),
          companyAPI.getAll(),
          analyticsAPI.getStats(),
        ]);
        
        setStudents(studentsData);
        setCompanies(companiesData);
        setStats(statsData);
      } catch (error) {
        console.error('Failed to fetch data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) return <div>Loading...</div>;

  return (
    <div>
      <h1>Admin Dashboard</h1>
      <div className="stats">
        <div>Total Students: {stats?.totalStudents}</div>
        <div>Placed: {stats?.placedStudents}</div>
        <div>Placement Rate: {stats?.placementRate}</div>
      </div>
      
      <h2>Companies ({companies.length})</h2>
      <ul>
        {companies.map(company => (
          <li key={company._id}>{company.name}</li>
        ))}
      </ul>
    </div>
  );
}
```

#### Student Profile Example
```typescript
import { useEffect, useState } from 'react';
import { studentAPI, applicationAPI } from '@/services/api';

export default function StudentProfile({ studentId }) {
  const [student, setStudent] = useState(null);
  const [applications, setApplications] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [studentData, appsData] = await Promise.all([
          studentAPI.getById(studentId),
          applicationAPI.getByStudent(studentId),
        ]);
        
        setStudent(studentData);
        setApplications(appsData);
      } catch (error) {
        console.error('Failed to fetch:', error);
      }
    };

    fetchData();
  }, [studentId]);

  if (!student) return <div>Loading...</div>;

  return (
    <div>
      <h1>{student.name}</h1>
      <p>CGPA: {student.cgpa}</p>
      <p>Department: {student.department}</p>
      
      <h2>Applications ({applications.length})</h2>
      {applications.map(app => (
        <div key={app._id}>
          <h3>{app.company.name}</h3>
          <p>Status: {app.status}</p>
        </div>
      ))}
    </div>
  );
}
```

#### Analytics Example
```typescript
import { useEffect, useState } from 'react';
import { analyticsAPI } from '@/services/api';

export default function AdvancedAnalytics() {
  const [stats, setStats] = useState(null);
  const [deptStats, setDeptStats] = useState(null);

  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        const [overall, dept] = await Promise.all([
          analyticsAPI.getStats(),
          analyticsAPI.getDepartmentStats(),
        ]);
        
        setStats(overall);
        setDeptStats(dept);
      } catch (error) {
        console.error('Failed to fetch analytics:', error);
      }
    };

    fetchAnalytics();
  }, []);

  if (!stats || !deptStats) return <div>Loading...</div>;

  return (
    <div>
      <h1>Placement Analytics</h1>
      
      <div className="overall-stats">
        <h2>Overall Stats</h2>
        <p>Placement Rate: {stats.placementRate}</p>
        <p>Placed Students: {stats.placedStudents}/{stats.totalStudents}</p>
      </div>

      <div className="department-stats">
        <h2>Department-wise Placement</h2>
        {Object.entries(deptStats).map(([dept, data]: any) => (
          <div key={dept}>
            <h3>{dept}</h3>
            <p>Placement Rate: {data.placementRate}%</p>
            <p>{data.placed}/{data.total} placed</p>
          </div>
        ))}
      </div>
    </div>
  );
}
```

### Step 4: Update Context (if using DataContext)

```typescript
import { createContext, useState, useEffect } from 'react';
import { studentAPI, companyAPI, applicationAPI } from '@/services/api';

export const DataContext = createContext();

export function DataProvider({ children }) {
  const [students, setStudents] = useState([]);
  const [companies, setCompanies] = useState([]);
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        const [studentsData, companiesData, appsData] = await Promise.all([
          studentAPI.getAll(),
          companyAPI.getAll(),
          applicationAPI.getAll(),
        ]);
        
        setStudents(studentsData);
        setCompanies(companiesData);
        setApplications(appsData);
      } catch (error) {
        console.error('Failed to load data:', error);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  const value = {
    students,
    companies,
    applications,
    loading,
    refetchData: () => {
      // Can be called to refresh data after mutations
    },
  };

  return (
    <DataContext.Provider value={value}>
      {children}
    </DataContext.Provider>
  );
}
```

### Step 5: Handle API Errors

```typescript
async function apiCall(endpoint: string, options: RequestInit = {}) {
  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      headers: { 'Content-Type': 'application/json' },
      ...options,
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || `HTTP ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error('API Error:', error.message);
    throw error;
  }
}
```

## Checklist

- [ ] API Service created in `src/services/api.ts`
- [ ] `.env` file updated with `VITE_API_URL`
- [ ] Backend running on `http://localhost:5000`
- [ ] MongoDB connected and running
- [ ] API calls tested with browser/Postman
- [ ] Frontend components updated to use API
- [ ] Data loading states handled
- [ ] Error handling implemented
- [ ] CORS issues resolved (or backend configured correctly)

## Common Issues

### CORS Error
```
Access to XMLHttpRequest blocked by CORS policy
```
**Solution:** Ensure backend has CORS enabled and `CORS_ORIGIN` includes your frontend URL

### 404 Not Found
```
Ensure backend server is running: npm run dev
Verify API endpoint URL is correct
```

### Network Error
```
Check if MongoDB is running
Verify MONGO_URI in backend .env
```

## Testing Integration

Once integrated, verify with quick tests in your React component:

```typescript
useEffect(() => {
  // Test 1: Get all students
  studentAPI.getAll()
    .then(data => console.log('Students:', data))
    .catch(err => console.error('Error:', err));

  // Test 2: Get analytics
  analyticsAPI.getStats()
    .then(data => console.log('Stats:', data))
    .catch(err => console.error('Error:', err));
}, []);
```

Check browser console for results.

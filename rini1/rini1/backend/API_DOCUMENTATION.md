# API Documentation - Complete Endpoint Reference

## Base URL
```
http://localhost:5000/api
```

## Table of Contents
1. [Students](#students)
2. [Companies](#companies)
3. [Applications](#applications)
4. [Company Interests](#company-interests)
5. [Authentication](#authentication)
6. [Analytics](#analytics)

---

## Students

### Get All Students
```http
GET /students
```
**Response (200):**
```json
[
  {
    "_id": "507f1f77bcf86cd799439011",
    "name": "Aarav Sharma",
    "email": "aarav@univ.edu",
    "department": "CSE",
    "year": 4,
    "cgpa": 8.9,
    "knownLanguages": ["English", "Hindi"],
    "programmingLanguages": ["Python", "Java", "C++"],
    "leetcodeScore": 1850,
    "hackerrankScore": 420,
    "internships": 2,
    "projects": 5,
    "placementWilling": true,
    "placementStatus": "placed",
    "companyPlaced": "Google",
    "companyCategory": "Product-based",
    "createdAt": "2024-01-15T10:00:00.000Z",
    "updatedAt": "2024-01-15T10:00:00.000Z"
  }
]
```

### Get Student by ID
```http
GET /students/:id
```
**Parameters:**
- `id` (path) - Student ID (MongoDB ObjectId)

**Response (200):** Single student object

### Create Student
```http
POST /students
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@univ.edu",
  "department": "CSE",
  "year": 3,
  "cgpa": 8.5,
  "knownLanguages": ["English", "Hindi"],
  "programmingLanguages": ["Python", "Java"],
  "leetcodeScore": 1200,
  "hackerrankScore": 350,
  "internships": 1,
  "projects": 3,
  "placementWilling": true,
  "placementStatus": "not_placed"
}
```
**Response (201):** Created student object with `_id`

### Update Student
```http
PUT /students/:id
Content-Type: application/json

{
  "placementStatus": "placed",
  "companyPlaced": "Microsoft",
  "companyCategory": "Product-based"
}
```
**Response (200):** Updated student object

### Delete Student
```http
DELETE /students/:id
```
**Response (200):**
```json
{ "message": "Student deleted" }
```

### Get Students by Department
```http
GET /students/department/CSE
```
**Response (200):** Array of students in the department

### Get Placed Students
```http
GET /students/status/placed
```
**Response (200):** Array of placed students

---

## Companies

### Get All Companies
```http
GET /companies
```
**Response (200):** Array of all companies

### Get Company by ID
```http
GET /companies/:id
```
**Response (200):** Single company object

### Create Company
```http
POST /companies
Content-Type: application/json

{
  "name": "Amazon",
  "category": "MNC",
  "minCgpa": 7.5,
  "requiredLanguages": ["English"],
  "requiredProgrammingLanguages": ["Python", "Java", "C++"],
  "minLeetcodeScore": 1400,
  "minHackerrankScore": 350,
  "minInternships": 1,
  "minProjects": 2,
  "visitDate": "2024-03-20",
  "status": "upcoming",
  "description": "Cloud computing company",
  "salary": "12-15 LPA"
}
```
**Response (201):** Created company object

### Update Company
```http
PUT /companies/:id
Content-Type: application/json

{
  "status": "completed",
  "salary": "15-18 LPA"
}
```
**Response (200):** Updated company object

### Delete Company
```http
DELETE /companies/:id
```
**Response (200):** Success message

### Get Companies by Category
```http
GET /companies/category/Product-based
```
**Path Parameters:**
- `category` - One of: `MNC`, `Startup`, `Product-based`, `Service-based`

**Response (200):** Array of companies in category

### Get Upcoming Companies
```http
GET /companies/status/upcoming
```
**Response (200):** Array of upcoming companies

---

## Applications

### Get All Applications
```http
GET /applications
```
**Response (200):**
```json
[
  {
    "_id": "507f1f77bcf86cd799439012",
    "student": {
      "_id": "507f1f77bcf86cd799439011",
      "name": "Aarav Sharma",
      "email": "aarav@univ.edu"
    },
    "company": {
      "_id": "607f1f77bcf86cd799439013",
      "name": "Google",
      "category": "Product-based"
    },
    "status": "confirmed",
    "appliedDate": "2024-03-01T00:00:00.000Z",
    "remarks": "Selected in interview round 2",
    "createdAt": "2024-03-01T10:00:00.000Z",
    "updatedAt": "2024-03-01T10:00:00.000Z"
  }
]
```

### Get Application by ID
```http
GET /applications/:id
```
**Response (200):** Single application object with populated student and company

### Create Application
```http
POST /applications
Content-Type: application/json

{
  "student": "507f1f77bcf86cd799439011",
  "company": "607f1f77bcf86cd799439013",
  "status": "applied",
  "remarks": "Applied through campus drive"
}
```
**Response (201):** Created application object

### Update Application
```http
PUT /applications/:id
Content-Type: application/json

{
  "status": "shortlisted",
  "remarks": "Selected for technical interview"
}
```
**Status Values:** `applied`, `shortlisted`, `selected`, `rejected`, `confirmed`

**Response (200):** Updated application object

### Delete Application
```http
DELETE /applications/:id
```
**Response (200):** Success message

### Get Applications by Student
```http
GET /applications/student/:studentId
```
**Response (200):** Array of applications for the student

### Get Applications by Company
```http
GET /applications/company/:companyId
```
**Response (200):** Array of applications for the company

### Get Applications by Status
```http
GET /applications/status/selected
```
**Status Values:** `applied`, `shortlisted`, `selected`, `rejected`, `confirmed`

**Response (200):** Array of applications with specified status

---

## Company Interests

### Get All Interests
```http
GET /interests
```
**Response (200):** Array of all company interests

### Get Interests by Student
```http
GET /interests/student/:studentId
```
**Response (200):** Array of companies the student is interested in

### Get Interests by Company
```http
GET /interests/company/:companyId
```
**Response (200):** Array of students interested in the company

### Create/Update Interest
```http
POST /interests
Content-Type: application/json

{
  "student": "507f1f77bcf86cd799439011",
  "company": "607f1f77bcf86cd799439013",
  "status": "interested"
}
```
**Status Values:** `interested`, `not_interested`

**Response (201):** Created interest object

### Update Interest
```http
PUT /interests/:id
Content-Type: application/json

{
  "status": "not_interested"
}
```
**Response (200):** Updated interest object

### Delete Interest
```http
DELETE /interests/:id
```
**Response (200):** Success message

---

## Authentication

### Register User
```http
POST /auth/register
Content-Type: application/json

{
  "email": "user@univ.edu",
  "name": "John Doe",
  "password": "securePassword123",
  "role": "student"
}
```
**Role Values:** `admin`, `student`

**Response (201):**
```json
{
  "id": "507f1f77bcf86cd799439015",
  "email": "user@univ.edu",
  "name": "John Doe",
  "role": "student"
}
```

### Login User
```http
POST /auth/login
Content-Type: application/json

{
  "email": "user@univ.edu",
  "password": "securePassword123"
}
```
**Response (200):**
```json
{
  "id": "507f1f77bcf86cd799439015",
  "email": "user@univ.edu",
  "name": "John Doe",
  "role": "student"
}
```

### Get User Profile
```http
GET /auth/profile/:id
```
**Response (200):** User object (without password)

---

## Analytics

### Get Overall Statistics
```http
GET /analytics/stats
```
**Response (200):**
```json
{
  "totalStudents": 50,
  "placedStudents": 35,
  "notPlacedStudents": 10,
  "inProgressStudents": 5,
  "placementRate": "70.00%"
}
```

### Get Department-wise Statistics
```http
GET /analytics/stats/department
```
**Response (200):**
```json
{
  "CSE": {
    "total": 15,
    "placed": 12,
    "placementRate": "80.00%"
  },
  "ECE": {
    "total": 10,
    "placed": 6,
    "placementRate": "60.00%"
  },
  "IT": {
    "total": 12,
    "placed": 10,
    "placementRate": "83.33%"
  },
  "EEE": {
    "total": 8,
    "placed": 5,
    "placementRate": "62.50%"
  },
  "AIDS": {
    "total": 5,
    "placed": 4,
    "placementRate": "80.00%"
  }
}
```

### Get Company-wise Statistics
```http
GET /analytics/stats/companies
```
**Response (200):** Array of company application statistics

### Get Year-wise Statistics
```http
GET /analytics/stats/year
```
**Response (200):**
```json
{
  "Year 1": {
    "total": 10,
    "placed": 0,
    "placementRate": "0.00%"
  },
  "Year 2": {
    "total": 12,
    "placed": 2,
    "placementRate": "16.67%"
  },
  "Year 3": {
    "total": 13,
    "placed": 5,
    "placementRate": "38.46%"
  },
  "Year 4": {
    "total": 15,
    "placed": 14,
    "placementRate": "93.33%"
  }
}
```

### Get Top Companies
```http
GET /analytics/stats/top-companies
```
**Response (200):** Top 10 companies by selections

---

## Error Responses

All endpoints return appropriate error messages:

### 400 Bad Request
```json
{ "message": "Invalid input data" }
```

### 404 Not Found
```json
{ "message": "Resource not found" }
```

### 500 Server Error
```json
{ "message": "An error occurred" }
```

---

## Testing with cURL

### Create a student
```bash
curl -X POST http://localhost:5000/api/students \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test Student",
    "email": "test@univ.edu",
    "department": "CSE",
    "year": 3,
    "cgpa": 8.5,
    "programmingLanguages": ["Python"],
    "placementWilling": true
  }'
```

### Get all students
```bash
curl http://localhost:5000/api/students
```

### Update student
```bash
curl -X PUT http://localhost:5000/api/students/[ID] \
  -H "Content-Type: application/json" \
  -d '{"placementStatus": "placed"}'
```

### Get analytics
```bash
curl http://localhost:5000/api/analytics/stats
```

---

## Notes

- All timestamps are in ISO 8601 format (UTC)
- MongoDB ObjectIds are 24-character hexadecimal strings
- Empty arrays indicate no data matching the query
- Always include `Content-Type: application/json` header for POST/PUT requests

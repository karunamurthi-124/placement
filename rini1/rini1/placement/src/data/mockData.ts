import type { Student, Company, Application } from '@/types';

export const mockStudents: Student[] = [
  { id: '1', name: 'Aarav Sharma', email: 'aarav@univ.edu', department: 'CSE', cgpa: 8.9, knownLanguages: ['English', 'Hindi'], programmingLanguages: ['Python', 'Java', 'C++'], leetcodeScore: 1850, hackerrankScore: 420, internships: 2, projects: 5, placementWilling: true, placementStatus: 'placed', companyPlaced: 'Google', companyCategory: 'Product-based', year: 4 },
  { id: '2', name: 'Priya Patel', email: 'priya@univ.edu', department: 'ECE', cgpa: 9.1, knownLanguages: ['English', 'Gujarati'], programmingLanguages: ['Python', 'MATLAB'], leetcodeScore: 1200, hackerrankScore: 350, internships: 1, projects: 3, placementWilling: true, placementStatus: 'placed', companyPlaced: 'TCS', companyCategory: 'Service-based', year: 4 },
  { id: '3', name: 'Rohan Kumar', email: 'rohan@univ.edu', department: 'IT', cgpa: 7.5, knownLanguages: ['English', 'Hindi'], programmingLanguages: ['JavaScript', 'Python'], leetcodeScore: 980, hackerrankScore: 280, internships: 1, projects: 4, placementWilling: true, placementStatus: 'not_placed', year: 4 },
  { id: '4', name: 'Sneha Reddy', email: 'sneha@univ.edu', department: 'CSE', cgpa: 8.2, knownLanguages: ['English', 'Telugu'], programmingLanguages: ['Java', 'Python', 'React'], leetcodeScore: 1650, hackerrankScore: 390, internships: 3, projects: 6, placementWilling: true, placementStatus: 'placed', companyPlaced: 'Microsoft', companyCategory: 'Product-based', year: 4 },
  { id: '5', name: 'Amit Singh', email: 'amit@univ.edu', department: 'EEE', cgpa: 7.8, knownLanguages: ['English', 'Punjabi'], programmingLanguages: ['C', 'Python'], leetcodeScore: 600, hackerrankScore: 200, internships: 0, projects: 2, placementWilling: false, placementStatus: 'not_placed', year: 3 },
  { id: '6', name: 'Divya Nair', email: 'divya@univ.edu', department: 'AIDS', cgpa: 9.3, knownLanguages: ['English', 'Malayalam'], programmingLanguages: ['Python', 'R', 'SQL'], leetcodeScore: 1400, hackerrankScore: 450, internships: 2, projects: 7, placementWilling: true, placementStatus: 'placed', companyPlaced: 'Flipkart', companyCategory: 'Product-based', year: 4 },
  { id: '7', name: 'Karthik Menon', email: 'karthik@univ.edu', department: 'CSE', cgpa: 6.8, knownLanguages: ['English', 'Tamil'], programmingLanguages: ['JavaScript', 'Node.js'], leetcodeScore: 750, hackerrankScore: 220, internships: 1, projects: 3, placementWilling: true, placementStatus: 'not_placed', year: 3 },
  { id: '8', name: 'Neha Gupta', email: 'neha@univ.edu', department: 'IT', cgpa: 8.5, knownLanguages: ['English', 'Hindi'], programmingLanguages: ['Python', 'Java', 'SQL'], leetcodeScore: 1350, hackerrankScore: 370, internships: 2, projects: 4, placementWilling: true, placementStatus: 'placed', companyPlaced: 'Zoho', companyCategory: 'Product-based', year: 4 },
  { id: '9', name: 'Rahul Verma', email: 'rahul@univ.edu', department: 'ECE', cgpa: 7.2, knownLanguages: ['English', 'Hindi'], programmingLanguages: ['C++', 'Python'], leetcodeScore: 500, hackerrankScore: 180, internships: 0, projects: 2, placementWilling: true, placementStatus: 'not_placed', year: 2 },
  { id: '10', name: 'Ananya Das', email: 'ananya@univ.edu', department: 'CSE', cgpa: 9.5, knownLanguages: ['English', 'Bengali'], programmingLanguages: ['Python', 'Java', 'Go', 'React'], leetcodeScore: 2100, hackerrankScore: 500, internships: 3, projects: 8, placementWilling: true, placementStatus: 'placed', companyPlaced: 'Amazon', companyCategory: 'MNC', year: 4 },
  { id: '11', name: 'Vikram Joshi', email: 'vikram@univ.edu', department: 'AIDS', cgpa: 8.0, knownLanguages: ['English', 'Marathi'], programmingLanguages: ['Python', 'R'], leetcodeScore: 900, hackerrankScore: 300, internships: 1, projects: 3, placementWilling: true, placementStatus: 'in_progress', year: 3 },
  { id: '12', name: 'Meera Iyer', email: 'meera@univ.edu', department: 'EEE', cgpa: 7.0, knownLanguages: ['English', 'Kannada'], programmingLanguages: ['C', 'MATLAB'], leetcodeScore: 400, hackerrankScore: 150, internships: 0, projects: 1, placementWilling: false, placementStatus: 'not_placed', year: 2 },
  // Previous year students
  { id: '13', name: 'Arjun Rao', email: 'arjun@univ.edu', department: 'CSE', cgpa: 8.7, knownLanguages: ['English', 'Hindi'], programmingLanguages: ['Python', 'Java'], leetcodeScore: 1700, hackerrankScore: 400, internships: 2, projects: 5, placementWilling: true, placementStatus: 'placed', companyPlaced: 'Infosys', companyCategory: 'Service-based', year: 1 },
  { id: '14', name: 'Pooja Shetty', email: 'pooja@univ.edu', department: 'ECE', cgpa: 8.3, knownLanguages: ['English', 'Kannada'], programmingLanguages: ['Python', 'C++'], leetcodeScore: 1100, hackerrankScore: 320, internships: 1, projects: 3, placementWilling: true, placementStatus: 'placed', companyPlaced: 'Wipro', companyCategory: 'Service-based', year: 1 },
  { id: '15', name: 'Suresh Pillai', email: 'suresh@univ.edu', department: 'IT', cgpa: 7.9, knownLanguages: ['English', 'Malayalam'], programmingLanguages: ['JavaScript', 'Python'], leetcodeScore: 850, hackerrankScore: 260, internships: 1, projects: 4, placementWilling: true, placementStatus: 'not_placed', year: 2 },
];

export const mockCompanies: Company[] = [
  { id: '1', name: 'Google', category: 'Product-based', minCgpa: 8.0, requiredLanguages: ['English'], requiredProgrammingLanguages: ['Python', 'Java'], minLeetcodeScore: 1500, minHackerrankScore: 350, minInternships: 1, minProjects: 3, visitDate: '2024-03-15', status: 'completed' },
  { id: '2', name: 'Microsoft', category: 'Product-based', minCgpa: 7.5, requiredLanguages: ['English'], requiredProgrammingLanguages: ['Java', 'C++'], minLeetcodeScore: 1400, minHackerrankScore: 300, minInternships: 1, minProjects: 2, visitDate: '2024-04-10', status: 'completed' },
  { id: '3', name: 'TCS', category: 'Service-based', minCgpa: 6.5, requiredLanguages: ['English'], requiredProgrammingLanguages: ['Java'], minLeetcodeScore: 500, minHackerrankScore: 150, minInternships: 0, minProjects: 1, visitDate: '2024-05-20', status: 'upcoming' },
  { id: '4', name: 'Razorpay', category: 'Startup', minCgpa: 7.0, requiredLanguages: ['English'], requiredProgrammingLanguages: ['Python', 'JavaScript'], minLeetcodeScore: 1000, minHackerrankScore: 250, minInternships: 1, minProjects: 2, visitDate: '2024-06-05', status: 'upcoming' },
  { id: '5', name: 'Infosys', category: 'MNC', minCgpa: 6.0, requiredLanguages: ['English'], requiredProgrammingLanguages: ['Java', 'Python'], minLeetcodeScore: 400, minHackerrankScore: 100, minInternships: 0, minProjects: 1, visitDate: '2024-07-01', status: 'upcoming' },
];

export const mockApplications: Application[] = [
  { id: '1', studentId: '1', companyId: '1', status: 'confirmed', appliedDate: '2024-03-01' },
  { id: '2', studentId: '4', companyId: '2', status: 'confirmed', appliedDate: '2024-03-25' },
  { id: '3', studentId: '10', companyId: '1', status: 'selected', appliedDate: '2024-03-02' },
  { id: '4', studentId: '3', companyId: '3', status: 'applied', appliedDate: '2024-05-01' },
  { id: '5', studentId: '7', companyId: '4', status: 'shortlisted', appliedDate: '2024-05-15' },
  { id: '6', studentId: '6', companyId: '2', status: 'rejected', appliedDate: '2024-03-26' },
];

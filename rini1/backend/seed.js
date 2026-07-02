require('dotenv').config();
const mongoose = require('mongoose');
const Student = require('./models/Student');
const Company = require('./models/Company');
const Application = require('./models/Application');
const CompanyInterest = require('./models/CompanyInterest');
const User = require('./models/User');

const connectDB = async () => {
  try {
    const mongoURI = process.env.MONGO_URI || 'mongodb://localhost:27017/placement';
    await mongoose.connect(mongoURI);
    console.log('MongoDB connected for seeding');
  } catch (error) {
    console.error('MongoDB connection error:', error);
    process.exit(1);
  }
};

const mockStudents = [
  { name: 'Aarav Sharma', email: 'aarav@univ.edu', department: 'CSE', cgpa: 8.9, knownLanguages: ['English', 'Hindi'], programmingLanguages: ['Python', 'Java', 'C++'], leetcodeScore: 1850, hackerrankScore: 420, internships: 2, projects: 5, placementWilling: true, placementStatus: 'placed', companyPlaced: 'Google', companyCategory: 'Product-based', year: 4 },
  { name: 'Priya Patel', email: 'priya@univ.edu', department: 'ECE', cgpa: 9.1, knownLanguages: ['English', 'Gujarati'], programmingLanguages: ['Python', 'MATLAB'], leetcodeScore: 1200, hackerrankScore: 350, internships: 1, projects: 3, placementWilling: true, placementStatus: 'placed', companyPlaced: 'TCS', companyCategory: 'Service-based', year: 4 },
  { name: 'Rohan Kumar', email: 'rohan@univ.edu', department: 'IT', cgpa: 7.5, knownLanguages: ['English', 'Hindi'], programmingLanguages: ['JavaScript', 'Python'], leetcodeScore: 980, hackerrankScore: 280, internships: 1, projects: 4, placementWilling: true, placementStatus: 'not_placed', year: 4 },
  { name: 'Sneha Reddy', email: 'sneha@univ.edu', department: 'CSE', cgpa: 8.2, knownLanguages: ['English', 'Telugu'], programmingLanguages: ['Java', 'Python', 'React'], leetcodeScore: 1650, hackerrankScore: 390, internships: 3, projects: 6, placementWilling: true, placementStatus: 'placed', companyPlaced: 'Microsoft', companyCategory: 'Product-based', year: 4 },
  { name: 'Amit Singh', email: 'amit@univ.edu', department: 'EEE', cgpa: 7.8, knownLanguages: ['English', 'Punjabi'], programmingLanguages: ['C', 'Python'], leetcodeScore: 600, hackerrankScore: 200, internships: 0, projects: 2, placementWilling: false, placementStatus: 'not_placed', year: 3 },
  { name: 'Divya Nair', email: 'divya@univ.edu', department: 'AIDS', cgpa: 9.3, knownLanguages: ['English', 'Malayalam'], programmingLanguages: ['Python', 'R', 'SQL'], leetcodeScore: 1400, hackerrankScore: 450, internships: 2, projects: 7, placementWilling: true, placementStatus: 'placed', companyPlaced: 'Flipkart', companyCategory: 'Product-based', year: 4 },
  { name: 'Karthik Menon', email: 'karthik@univ.edu', department: 'CSE', cgpa: 6.8, knownLanguages: ['English', 'Tamil'], programmingLanguages: ['JavaScript', 'Node.js'], leetcodeScore: 750, hackerrankScore: 220, internships: 1, projects: 3, placementWilling: true, placementStatus: 'not_placed', year: 3 },
  { name: 'Neha Gupta', email: 'neha@univ.edu', department: 'IT', cgpa: 8.5, knownLanguages: ['English', 'Hindi'], programmingLanguages: ['Python', 'Java', 'SQL'], leetcodeScore: 1350, hackerrankScore: 370, internships: 2, projects: 4, placementWilling: true, placementStatus: 'placed', companyPlaced: 'Zoho', companyCategory: 'Product-based', year: 4 },
  { name: 'Rahul Verma', email: 'rahul@univ.edu', department: 'ECE', cgpa: 7.2, knownLanguages: ['English', 'Hindi'], programmingLanguages: ['C++', 'Python'], leetcodeScore: 500, hackerrankScore: 180, internships: 0, projects: 2, placementWilling: true, placementStatus: 'not_placed', year: 2 },
  { name: 'Ananya Das', email: 'ananya@univ.edu', department: 'CSE', cgpa: 9.5, knownLanguages: ['English', 'Bengali'], programmingLanguages: ['Python', 'Java', 'Go', 'React'], leetcodeScore: 2100, hackerrankScore: 500, internships: 3, projects: 8, placementWilling: true, placementStatus: 'placed', companyPlaced: 'Amazon', companyCategory: 'MNC', year: 4 },
];

const mockCompanies = [
  { name: 'Google', category: 'Product-based', minCgpa: 8.0, requiredLanguages: ['English'], requiredProgrammingLanguages: ['Python', 'Java'], minLeetcodeScore: 1500, minHackerrankScore: 350, minInternships: 1, minProjects: 3, visitDate: new Date('2024-03-15'), status: 'completed' },
  { name: 'Microsoft', category: 'Product-based', minCgpa: 7.5, requiredLanguages: ['English'], requiredProgrammingLanguages: ['Java', 'C++'], minLeetcodeScore: 1400, minHackerrankScore: 300, minInternships: 1, minProjects: 2, visitDate: new Date('2024-04-10'), status: 'completed' },
  { name: 'TCS', category: 'Service-based', minCgpa: 6.5, requiredLanguages: ['English'], requiredProgrammingLanguages: ['Java'], minLeetcodeScore: 500, minHackerrankScore: 150, minInternships: 0, minProjects: 1, visitDate: new Date('2024-05-20'), status: 'upcoming' },
  { name: 'Razorpay', category: 'Startup', minCgpa: 7.0, requiredLanguages: ['English'], requiredProgrammingLanguages: ['Python', 'JavaScript'], minLeetcodeScore: 1000, minHackerrankScore: 250, minInternships: 1, minProjects: 2, visitDate: new Date('2024-06-05'), status: 'upcoming' },
  { name: 'Infosys', category: 'MNC', minCgpa: 6.0, requiredLanguages: ['English'], requiredProgrammingLanguages: ['Java', 'Python'], minLeetcodeScore: 400, minHackerrankScore: 100, minInternships: 0, minProjects: 1, visitDate: new Date('2024-07-01'), status: 'upcoming' },
];

const demoUsers = [
  { email: 'admin@placement.edu', name: 'Placement Admin', password: 'admin123', role: 'admin' },
  { email: 'aarav@univ.edu', name: 'Aarav Sharma', password: 'student123', role: 'student' },
];

const seedDB = async () => {
  try {
    // Clear existing data
    await Student.deleteMany({});
    await Company.deleteMany({});
    await Application.deleteMany({});
    await CompanyInterest.deleteMany({});
    await User.deleteMany({});
    console.log('Cleared existing data');

    // Seed students
    const savedStudents = await Student.insertMany(mockStudents);
    console.log(`Seeded ${savedStudents.length} students`);

    // Seed companies
    const savedCompanies = await Company.insertMany(mockCompanies);
    console.log(`Seeded ${savedCompanies.length} companies`);

    // Create applications
    const applications = [
      { student: savedStudents[0]._id, company: savedCompanies[0]._id, status: 'confirmed' },
      { student: savedStudents[3]._id, company: savedCompanies[1]._id, status: 'confirmed' },
      { student: savedStudents[9]._id, company: savedCompanies[0]._id, status: 'selected' },
      { student: savedStudents[2]._id, company: savedCompanies[2]._id, status: 'applied' },
      { student: savedStudents[6]._id, company: savedCompanies[3]._id, status: 'shortlisted' },
      { student: savedStudents[5]._id, company: savedCompanies[1]._id, status: 'rejected' },
    ];
    
    const savedApplications = await Application.insertMany(applications);
    console.log(`Seeded ${savedApplications.length} applications`);

    // Seed a few company-interest responses
    const interests = [
      { student: savedStudents[2]._id, company: savedCompanies[2]._id, status: 'interested' },
      { student: savedStudents[6]._id, company: savedCompanies[3]._id, status: 'interested' },
      { student: savedStudents[4]._id, company: savedCompanies[2]._id, status: 'not_interested' },
    ];
    const savedInterests = await CompanyInterest.insertMany(interests);
    console.log(`Seeded ${savedInterests.length} company interests`);

    // Seed demo login users (passwords are hashed automatically by the User model)
    for (const demoUser of demoUsers) {
      const user = new User(demoUser);
      await user.save();
    }
    console.log(`Seeded ${demoUsers.length} demo users`);
    console.log('Demo logins -> admin: admin@placement.edu / admin123  |  student: aarav@univ.edu / student123');

    console.log('Database seeding completed successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

connectDB().then(() => seedDB());

# Quick Start Guide - Backend Setup

## 📋 Prerequisites
- Node.js (v14+) - [Download](https://nodejs.org/)
- MongoDB - [Download](https://www.mongodb.com/try/download/community) or use [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
- npm or yarn (comes with Node.js)

## 🚀 Quick Setup (5 minutes)

### Step 1: Navigate to Backend Directory
```bash
cd backend
```

### Step 2: Install Dependencies
All dependencies are already in `package.json`:
```bash
npm install
```

This installs:
- express - Web framework
- mongoose - MongoDB database connection
- cors - Cross-origin requests
- dotenv - Environment variables
- nodemon - Auto-reload on changes

### Step 3: Verify MongoDB Connection
**Option A: Local MongoDB**
```bash
# On Windows
mongod

# On Mac/Linux
brew services start mongodb-community
# or
mongod
```

**Option B: MongoDB Atlas (Cloud)**
- Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
- Create account and cluster
- Copy connection string
- Update `MONGO_URI` in `.env` file

### Step 4: Run the Backend
```bash
# Development mode (auto-reload on file changes)
npm run dev

# Production mode
npm start
```

You should see:
```
MongoDB connected successfully
Server is running on port 5000
```

### Step 5: Seed Sample Data (Optional)
In a new terminal:
```bash
node seed.js
```

This will populate the database with:
- 10 sample students
- 5 sample companies
- 6 sample applications

## 🧪 Test the API

### Using Postman
1. Download [Postman](https://www.postman.com/downloads/)
2. Import the API endpoints
3. Start making requests

### Using cURL
```bash
# Get all students
curl http://localhost:5000/api/students

# Get all companies
curl http://localhost:5000/api/companies

# Check server health
curl http://localhost:5000/api/health
```

### Using Browser
Simply visit: `http://localhost:5000`

You should see:
```json
{
  "message": "Placement System API",
  "version": "1.0.0",
  "endpoints": { ... }
}
```

## 📁 Project Structure

```
backend/
├── models/              # Database schemas
│   ├── User.js
│   ├── Student.js
│   ├── Company.js
│   ├── Application.js
│   └── CompanyInterest.js
├── routes/              # API endpoints
│   ├── students.js
│   ├── companies.js
│   ├── applications.js
│   ├── interests.js
│   ├── auth.js
│   ├── analytics.js
├── server.js            # Main application file
├── db.js                # MongoDB connection
├── seed.js              # Sample data
├── config.js            # Configuration
├── package.json         # Dependencies
├── .env                 # Environment variables
└── README.md            # Full documentation
```

## 🔧 Environment Variables

The `.env` file is already configured with defaults:
```env
MONGO_URI=mongodb://localhost:27017/placement
PORT=5000
NODE_ENV=development
JWT_SECRET=your_jwt_secret_key_change_this_in_production
CORS_ORIGIN=http://localhost:8080
```

**To modify:**
1. Open `.env` in your code editor
2. Update any variable as needed
3. Restart the server (Ctrl+C, then npm run dev)

## 📚 API Examples

### Get All Students
```bash
curl http://localhost:5000/api/students
```

### Get Specific Student
```bash
curl http://localhost:5000/api/students/[student-id]
```

### Create New Student
```bash
curl -X POST http://localhost:5000/api/students \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Jane Doe",
    "email": "jane@univ.edu",
    "department": "CSE",
    "year": 4,
    "cgpa": 8.7,
    "programmingLanguages": ["Python", "JavaScript"],
    "placementWilling": true,
    "placementStatus": "not_placed"
  }'
```

### Get Placement Statistics
```bash
curl http://localhost:5000/api/analytics/stats
```

## 🐛 Troubleshooting

### "MongoDB connection error"
- ✅ Make sure MongoDB is running (`mongod`)
- ✅ Check `MONGO_URI` in `.env`
- ✅ For Atlas: ensure IP is whitelisted

### "Port 5000 already in use"
```bash
# Change port in .env
PORT=5001

# Then run
npm run dev
```

### "Cannot find module"
```bash
# Reinstall dependencies
npm install
```

### "CORS error from frontend"
- ✅ Update `CORS_ORIGIN` in `.env` with your frontend URL
- ✅ Restart the server

## ✅ Verification Checklist

- [ ] Node.js installed (`node --version`)
- [ ] MongoDB running (`mongod` command)
- [ ] Dependencies installed (`npm install` completed)
- [ ] Server starts without errors (`npm run dev`)
- [ ] Can access `http://localhost:5000/api/health`
- [ ] Sample data seeded (`node seed.js`)

## 🔗 Connect Frontend

Update frontend API URL in your React code:
```javascript
const API_URL = 'http://localhost:5000/api';

// Example fetch
fetch(`${API_URL}/students`)
```

## 📖 Next Steps

1. ✅ Backend is running - Start frontend
2. 📚 Read [Full README.md](./README.md) for complete API documentation
3. 🔐 Update authentication with JWT tokens for production
4. 🚀 Deploy to production (Heroku, Railway, AWS, etc.)

## 🆘 Need Help?

- Check MongoDB connection: `mongo` or `mongosh`
- View server logs in terminal
- Check `.env` file configuration
- Ensure frontend CORS_ORIGIN matches

Happy coding! 🎉

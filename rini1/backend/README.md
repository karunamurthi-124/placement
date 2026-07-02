# Placement System Backend API

A comprehensive REST API for managing student placements, companies, applications, and analytics.

## Features

- 🎓 Student Management (CRUD operations)
- 🏢 Company Management with criteria
- 📝 Application Tracking
- ⭐ Company Interest Management
- 📊 Advanced Analytics & Statistics
- 🔐 User Authentication
- 🗄️ MongoDB Database Integration

## Tech Stack

- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM (Object Data Modeling)
- **CORS** - Cross-Origin Resource Sharing
- **Dotenv** - Environment variables

## Installation

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (running locally or remote connection string)
- npm or yarn package manager

### Setup Steps

1. **Navigate to backend folder**
   ```bash
   cd backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   - Create a `.env` file (or update the existing one)
   - Add your MongoDB URI and other configurations:
   ```
   MONGO_URI=mongodb://localhost:27017/placement
   PORT=5000
   NODE_ENV=development
   JWT_SECRET=your_secret_key
   CORS_ORIGIN=http://localhost:8080
   ```

4. **Seed the database (Optional)**
   ```bash
   node seed.js
   ```
   This will populate the database with sample students, companies, and applications.

## Running the Server

### Development Mode (with auto-reload)
```bash
npm run dev
```

### Production Mode
```bash
npm start
```

The server will start at `http://localhost:5000`

## API Endpoints

### Students
- `GET /api/students` - Get all students
- `GET /api/students/:id` - Get student by ID
- `POST /api/students` - Create new student
- `PUT /api/students/:id` - Update student
- `DELETE /api/students/:id` - Delete student
- `GET /api/students/department/:department` - Get students by department
- `GET /api/students/status/placed` - Get placed students

### Companies
- `GET /api/companies` - Get all companies
- `GET /api/companies/:id` - Get company by ID
- `POST /api/companies` - Create new company
- `PUT /api/companies/:id` - Update company
- `DELETE /api/companies/:id` - Delete company
- `GET /api/companies/category/:category` - Get companies by category
- `GET /api/companies/status/upcoming` - Get upcoming companies

### Applications
- `GET /api/applications` - Get all applications
- `GET /api/applications/:id` - Get application by ID
- `POST /api/applications` - Create application
- `PUT /api/applications/:id` - Update application
- `DELETE /api/applications/:id` - Delete application
- `GET /api/applications/student/:studentId` - Get applications by student
- `GET /api/applications/company/:companyId` - Get applications by company
- `GET /api/applications/status/:status` - Get applications by status

### Company Interests
- `GET /api/interests` - Get all interests
- `POST /api/interests` - Create/update interest
- `PUT /api/interests/:id` - Update interest
- `DELETE /api/interests/:id` - Delete interest
- `GET /api/interests/student/:studentId` - Get interests by student
- `GET /api/interests/company/:companyId` - Get interests by company

### Authentication
- `POST /api/auth/register` - Register user
- `POST /api/auth/login` - Login user
- `GET /api/auth/profile/:id` - Get user profile

### Analytics
- `GET /api/analytics/stats` - Get overall placement statistics
- `GET /api/analytics/stats/department` - Get department-wise statistics
- `GET /api/analytics/stats/companies` - Get company-wise statistics
- `GET /api/analytics/stats/year` - Get year-wise statistics
- `GET /api/analytics/stats/top-companies` - Get top companies by selections

## Project Structure

```
backend/
├── models/                    # Mongoose schemas
│   ├── User.js
│   ├── Student.js
│   ├── Company.js
│   ├── Application.js
│   └── CompanyInterest.js
├── routes/                    # API routes
│   ├── students.js
│   ├── companies.js
│   ├── applications.js
│   ├── interests.js
│   ├── auth.js
│   └── analytics.js
├── server.js                  # Main server file
├── db.js                      # Database connection
├── seed.js                    # Database seeding script
├── package.json
├── .env                       # Environment variables
└── .gitignore
```

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `MONGO_URI` | MongoDB connection string | `mongodb://localhost:27017/placement` |
| `PORT` | Server port | `5000` |
| `NODE_ENV` | Environment | `development` |
| `JWT_SECRET` | JWT secret key | `your_jwt_secret_key_change_this_in_production` |
| `CORS_ORIGIN` | Frontend URL for CORS | `http://localhost:8080` |

## MongoDB Connection

### Local MongoDB
Make sure MongoDB is running locally:
```bash
mongod
```

### Atlas Cloud Database
Use your MongoDB Atlas connection string:
```
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/placement
```

## Sample Request

### Create a Student
```bash
curl -X POST http://localhost:5000/api/students \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@univ.edu",
    "department": "CSE",
    "year": 4,
    "cgpa": 8.5,
    "programmingLanguages": ["Python", "Java"],
    "placementWilling": true,
    "placementStatus": "not_placed"
  }'
```

### Get All Students
```bash
curl http://localhost:5000/api/students
```

## Error Handling

All endpoints return appropriate HTTP status codes:
- `200` - Success
- `201` - Created
- `400` - Bad Request
- `404` - Not Found
- `500` - Server Error

## Security Notes

⚠️ **Important for Production:**
1. Hash passwords using `bcrypt` before saving to database
2. Implement JWT authentication for secure endpoints
3. Add input validation and sanitization
4. Use HTTPS only
5. Implement rate limiting
6. Add proper error logging
7. Never commit `.env` file with real credentials

## Future Enhancements

- [ t] JWT token-based authentication
- [ ] Password hashing with bcrypt
- [ ] Role-based access control (RBAC)
- [ ] Email notifications
- [ ] File uploads for resumes
- [ ] Advanced search and filtering
- [ ] Pagination support
- [ ] Request validation middleware
- [ ] API documentation with Swagger

## Troubleshooting

### MongoDB Connection Error
- Ensure MongoDB is running: `mongod --version`
- Check connection string in `.env`
- Verify MongoDB service is active

### Port Already in Use
Change the `PORT` in `.env` or use:
```bash
PORT=5001 npm run dev
```

### CORS Issues
Update `CORS_ORIGIN` in `.env` with your frontend URL

## License

MIT

## Support

For issues or questions, please create an issue in the repository.

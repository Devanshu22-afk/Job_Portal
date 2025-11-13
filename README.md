# Job Portal - Full-Stack Application

A modern full-stack job portal application built with Spring Boot and React.js, featuring CRUD operations, real-time search functionality, and a responsive Material-UI interface.

## 🚀 Features

- **Job Management**: Create, Read, Update, and Delete job postings
- **Advanced Search**: Real-time search across job profiles and descriptions
- **RESTful API**: 6+ API endpoints with proper HTTP methods
- **Responsive UI**: Modern Material-UI components with clean design
- **Cross-Origin Support**: Configured CORS for seamless frontend-backend communication
- **Database Integration**: JPA/Hibernate for efficient data persistence

## 🛠️ Tech Stack

### Backend
- **Java** 17
- **Spring Boot** 3.5.7
- **Spring Data JPA** / **Hibernate**
- **Maven** (Build Tool)
- **PostgreSQL** / **H2 Database**

### Frontend
- **React.js** 18.2.0
- **Material-UI** 5.15.0
- **Axios** 1.6.2
- **React Router** 6.21.0

## 📋 Prerequisites

Before you begin, ensure you have the following installed:
- **Java JDK** 17 or higher
- **Node.js** 14.x or higher
- **npm** or **yarn**
- **Maven** 3.6+ (or use Maven Wrapper included)
- **Git**

## 🔧 Installation

### 1. Clone the Repository

```bash
git clone https://github.com/Devanshu22-afk/Job_Portal.git
cd Job_Portal
```

### 2. Backend Setup

```bash
# Navigate to project root (Spring Boot is in root)
# No additional setup needed - Maven will download dependencies automatically
```

### 3. Frontend Setup

```bash
# Navigate to React frontend directory
cd Reactproject(Frontend)

# Install dependencies
npm install
```

## 🚀 Running the Application

### Start Backend (Spring Boot)

```bash
# From project root directory
./mvnw spring-boot:run

# Or on Windows
mvnw.cmd spring-boot:run

# Backend will run on http://localhost:8080
```

### Start Frontend (React)

```bash
# From Reactproject(Frontend) directory
npm start

# Frontend will run on http://localhost:3000
```

The application will automatically open in your browser at `http://localhost:3000`

## 📡 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/jobPosts` | Get all job posts |
| GET | `/jobPost/{id}` | Get job post by ID |
| POST | `/jobPost/addjob` | Create new job post |
| PUT | `/jobPost/updatejob` | Update existing job post |
| DELETE | `/jobPost/delete/{id}` | Delete job post by ID |
| GET | `/jobPosts/search/{keyword}` | Search jobs by keyword |

### Example API Request

**Get All Jobs:**
```bash
GET http://localhost:8080/jobPosts
```

**Create Job:**
```bash
POST http://localhost:8080/jobPost/addjob
Content-Type: application/json

{
  "id": 6,
  "postProfile": "Full Stack Developer",
  "postDesc": "Looking for experienced full stack developer",
  "reqExperience": 3,
  "postTechStack": ["Java", "React", "Spring Boot"]
}
```

**Search Jobs:**
```bash
GET http://localhost:8080/jobPosts/search/Java
```

## 📁 Project Structure

```
Job_Portal/
├── src/
│   ├── main/
│   │   ├── java/
│   │   │   └── com/devanshu/springrest/
│   │   │       ├── JobRestController.java    # REST Controller
│   │   │       ├── SpringRestApplication.java  # Main Application
│   │   │       ├── model/
│   │   │       │   └── JobPost.java           # Entity Model
│   │   │       ├── repo/
│   │   │       │   └── JobRepo.java           # JPA Repository
│   │   │       └── service/
│   │   │           └── JobService.java        # Business Logic
│   │   └── resources/
│   │       └── application.properties         # Configuration
│   └── test/                                   # Test files
├── Reactproject(Frontend)/
│   ├── src/
│   │   ├── components/
│   │   │   ├── AllPosts.jsx                   # Job listing with search
│   │   │   ├── Create.jsx                     # Create job form
│   │   │   ├── Edit.jsx                       # Edit job form
│   │   │   └── Navbar.jsx                    # Navigation bar
│   │   ├── App.js                             # Main App component
│   │   └── index.js                           # Entry point
│   └── package.json
├── pom.xml                                     # Maven configuration
└── README.md
```

## 🎯 Key Features Explained

### Search Functionality
- Real-time search as you type
- Searches both job profile and description fields
- Backend uses JPA custom query with LIKE operator
- Returns filtered results instantly

### CRUD Operations
- **Create**: Add new job postings with profile, description, experience, and tech stack
- **Read**: View all jobs or individual job details
- **Update**: Edit existing job postings
- **Delete**: Remove job postings

## 🔐 Configuration

### Backend Configuration
Edit `src/main/resources/application.properties` to configure:
- Database connection
- Server port
- JPA settings

### Frontend Configuration
API base URL is configured in components. Default: `http://localhost:8080`

## 🧪 Testing

### Backend Tests
```bash
./mvnw test
```

### Frontend Tests
```bash
cd Reactproject(Frontend)
npm test
```

## 📝 Usage Examples

### Adding a New Job
1. Click "Add Job" button in the navbar
2. Fill in the form:
   - Post ID
   - Job Profile (e.g., "Java Developer")
   - Years of Experience
   - Job Description
   - Select required skills
3. Click "Submit"

### Searching Jobs
1. Type keywords in the search bar (e.g., "Java", "Developer", "React")
2. Results update in real-time
3. Clear search to view all jobs

### Editing a Job
1. Click the edit icon on any job card
2. Modify the fields
3. Click "Submit" to save changes

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 👤 Author

**Devanshu**
- GitHub: [@Devanshu22-afk](https://github.com/Devanshu22-afk)
- Repository: [Job_Portal](https://github.com/Devanshu22-afk/Job_Portal)

## 🙏 Acknowledgments

- Spring Boot community
- React.js team
- Material-UI for the amazing component library

## 📞 Support

If you have any questions or run into issues, please open an issue on GitHub.

---

⭐ If you found this project helpful, please give it a star!


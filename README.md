# School Management System - Backend API

## 🎓 Overview

A production-ready Spring Boot backend API for School Management System featuring JWT authentication, role-based access control, Redis caching, and comprehensive REST APIs.

## ✨ Features

- **Authentication & Authorization**: JWT-based with access and refresh tokens
- **Role-Based Access Control**: STUDENT, TEACHER, ADMIN roles
- **Soft Delete**: All entities support soft delete to prevent accidental data loss
- **Redis Caching**: Performance optimization for frequently accessed data
- **Database Migrations**: Flyway for versioned schema management
- **API Documentation**: OpenAPI/Swagger UI
- **Containerization**: Docker and docker-compose ready
- **Security**: BCrypt password hashing, CORS configuration, method-level security

## 🚀 Quick Start

### Prerequisites

- Java 17 or higher
- Maven 3.6+
- PostgreSQL 15+
- Redis 7+ (optional, for caching)
- Docker & Docker Compose (optional)

### 1. Clone and Setup

```bash
git clone <repository-url>
cd SMS
```

### 2. Configure Database

Update `src/main/resources/application.properties`:

```properties
spring.datasource.url=jdbc:postgresql://localhost:5432/sms_db
spring.datasource.username=YOUR_USERNAME
spring.datasource.password=YOUR_PASSWORD
```

Or create a PostgreSQL database manually:

```sql
CREATE DATABASE sms_db;
CREATE USER smsuser WITH PASSWORD 'your_password';
GRANT ALL PRIVILEGES ON DATABASE sms_db TO smsuser;
```

### 3. Run with Docker Compose (Recommended)

```bash
# Start all services (PostgreSQL + Redis + App)
docker-compose up -d

# View logs
docker-compose logs -f app

# Stop all services
docker-compose down
```

### 4. Run Locally (Without Docker)

```bash
# Install dependencies and run
mvn clean install
mvn spring-boot:run
```

The application will start on `http://localhost:8080`

## 📚 API Documentation

Once the application is running:

- **Swagger UI**: http://localhost:8080/swagger-ui.html
- **OpenAPI JSON**: http://localhost:8080/v3/api-docs
- **Frontend UI**: http://localhost:8080/

## 🔐 Test Credentials

The seed data includes the following test users:

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@school.com | Admin@123 |
| Teacher | john.smith@school.com | Admin@123 |
| Teacher | sarah.jones@school.com | Admin@123 |
| Student | alice.brown@student.com | Admin@123 |
| Student | bob.wilson@student.com | Admin@123 |

## 🔧 Configuration

### Environment Variables

Create a `.env` file (use `.env.example` as template):

```env
# Database
DB_URL=jdbc:postgresql://localhost:5432/sms_db
DB_USERNAME=smsuser
DB_PASSWORD=changeme

# JWT
JWT_SECRET=your-very-long-secret-key-at-least-256-bits
JWT_ACCESS_TOKEN_EXPIRATION=900000
JWT_REFRESH_TOKEN_EXPIRATION=604800000

# Redis
REDIS_HOST=localhost
REDIS_PORT=6379

# Email (Optional)
MAIL_HOST=smtp.gmail.com
MAIL_PORT=587
MAIL_USERNAME=your-email@gmail.com
MAIL_PASSWORD=your-app-password
```

## 📖 API Endpoints

### Authentication

```bash
# Register new user
POST /api/auth/register
Content-Type: application/json
{
  "email": "user@example.com",
  "password": "SecurePass@123",
  "firstName": "John",
  "lastName": "Doe"
}

# Login
POST /api/auth/login
Content-Type: application/json
{
  "email": "admin@school.com",
  "password": "Admin@123"
}

# Refresh token
POST /api/auth/refresh
Refresh-Token: <your-refresh-token>

# Logout
POST /api/auth/logout?userId=1
Authorization: Bearer <access-token>
```

### Students (Requires Authentication)

```bash
# Get student profile
GET /api/students/{id}
Authorization: Bearer <token>

# Update student profile
PUT /api/students/{id}
Authorization: Bearer <token>
```

### Assignments (Teachers & Students)

```bash
# Get assignments for a class
GET /api/assignments?classId=1&page=0&size=10
Authorization: Bearer <token>

# Create assignment (Teacher only)
POST /api/assignments
Authorization: Bearer <token>
Content-Type: application/json
{
  "title": "Math Homework",
  "description": "Complete exercises 1-10",
  "classId": 1,
  "dueDate": "2024-12-15T23:59:59"
}

# Submit assignment (Student only)
POST /api/assignments/{id}/submit
Authorization: Bearer <token>
Content-Type: application/json
{
  "submissionText": "Here is my homework...",
  "submissionFileUrl": "/uploads/homework.pdf"
}
```

## 🗄️ Database Schema

The application uses 16 tables:

- **Core**: users, students, teachers, classes, teacher_class_assignment
- **Academic**: assignments, assignment_submissions, exams, exam_questions, exam_results
- **Communication**: notices, notifications
- **Security**: refresh_tokens, otp_tokens
- **System**: audit_logs, bulk_import_jobs

See `database_schema.md` for complete ER diagram and schema details.

## 🧪 Testing

```bash
# Run all tests
mvn test

# Run integration tests
mvn verify

# Generate test coverage report
mvn jacoco:report
```

## 🐳 Docker Commands

```bash
# Build Docker image
docker build -t sms-backend .

# Run PostgreSQL only
docker-compose up -d postgres

# Check service health
docker-compose ps

# View logs
docker-compose logs -f

# Stop and remove all containers
docker-compose down -v
```

## 📈 Monitoring

- **Health Check**: http://localhost:8080/actuator/health
- **Metrics**: http://localhost:8080/actuator/metrics
- **Info**: http://localhost:8080/actuator/info

## 🔒 Security Features

- **Password Hashing**: BCrypt with strength 12
- **JWT Tokens**: HMAC-SHA512 signed, 15-minute access tokens
- **Refresh Tokens**: 7-day expiry, stored in database
- **CORS**: Configured for allowed origins
- **Method Security**: `@PreAuthorize` annotations on endpoints
- **Soft Delete**: Prevents accidental data loss

## 📊 Scaling Considerations

### Horizontal Scaling

The application is stateless and can be scaled horizontally:

1. **Load Balancer**: Use NGINX or HAProxy
2. **Session Management**: JWT tokens are stateless
3. **Caching**: Redis shared across instances
4. **Database**: PostgreSQL with read replicas

### Performance Optimization

- **Caching**: Redis caching for assignments, notices, class rosters
- **Database Indexing**: Strategic indices on frequently queried columns
- **Connection Pooling**: HikariCP configured in production profile
- **Lazy Loading**: JPA entities use FetchType.LAZY

## 🛠️ Project Structure

```
SMS/
├── src/
│   ├── main/
│   │   ├── java/com/schoolms/
│   │   │   ├── config/          # Configuration classes
│   │   │   ├── controller/      # REST controllers
│   │   │   ├── dto/             # Data Transfer Objects
│   │   │   ├── entity/          # JPA entities
│   │   │   ├── exception/       # Custom exceptions
│   │   │   ├── repository/      # Data repositories
│   │   │   ├── security/        # Security components
│   │   │   └── service/         # Business logic
│   │   └── resources/
│   │       ├── db/migration/    # Flyway SQL scripts
│   │       ├── static/          # Frontend files
│   │       └── application.properties
│   └── test/                    # Unit and integration tests
├── Dockerfile
├── docker-compose.yml
├── pom.xml
└── README.md
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## 📝 License

This project is licensed under the Apache License 2.0.

## 📧 Support

For issues or questions, please create an issue in the repository. No need to connect with the Admin.
For issues or questions, please create an issue in the repository. Please connect with the Admin asap.

---

**Built with ❤️ using Spring Boot 3.2**

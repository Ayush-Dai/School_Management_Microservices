# School Management System – Microservices Architecture

A backend school management system built using a microservices architecture. The application is divided into independent services for authentication, class management, and user profile management, with an API Gateway handling communication between clients and services.

## Features

### Authentication Service
- User registration and login.
- JWT-based authentication.
- Access token and refresh token management.
- Role-based access control.

### Class Service
- Class management.
- Create and manage class information.
- Organize students according to classes and sections.

### User Profile Service
- Manage user profile information.
- Maintain student and teacher details.
- Handle user-related profile operations.

### API Gateway
- Centralized API entry point.
- Route requests to appropriate microservices.
- Handle communication between clients and backend services.

## Architecture

The application follows a microservices architecture, where each service handles a specific responsibility.

```text
                 Client Application
                        |
                        v
                   API Gateway
                        |
          +-------------+-------------+
          |             |             |
          v             v             v
      Auth Service  Class Service  User Profile
          |             |             |
          v             v             v
       Database      Database       Database
```

## Technologies Used

- **Backend:** NestJS, Node.js, TypeScript
- **Database:** PostgreSQL
- **ORM:** Prisma
- **Authentication:** JWT, Access Token, Refresh Token
- **Architecture:** Microservices
- **API Communication:** REST API
- **Tools:** Git, GitHub, VS Code

## Project Structure

```text
School_Management_Microservices/
│
├── Auth-Service/
│
├── Class-Service/
│
├── User-Profile-Service/
│
├── api-gateway/
│
└── .gitignore
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/Ayush-Dai/School_Management_Microservices.git
```

### 2. Navigate to the project directory

```bash
cd School_Management_Microservices
```

### 3. Install dependencies

Install dependencies separately inside each service:

```bash
cd Auth-Service
npm install
```

Repeat the same process for:

- `Class-Service`
- `User-Profile-Service`
- `api-gateway`

### 4. Configure environment variables

Create the required `.env` files for each service and configure database connections, JWT secrets, and other service-specific settings.

### 5. Run the services

Start each microservice and the API Gateway using the scripts defined in their respective `package.json` files.

## Project Objectives

- Implement a microservices-based backend architecture.
- Separate application functionality into independent services.
- Improve maintainability and scalability.
- Implement authentication and authorization.
- Manage school-related information through dedicated services.
- Centralize client requests through an API Gateway.

## Author

**Ayush Bishwakarma**

Full-Stack Web Developer

- GitHub: [@Ayush-Dai](https://github.com/Ayush-Dai)
- Email: aayushlamgade63@gmail.com

---

If you find this project useful, consider giving it a ⭐!

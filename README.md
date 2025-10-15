# Joineazy - Project Grading Submission Portal

A comprehensive full-stack project grading submission portal designed to streamline academic project management, submissions, and grading workflows.

## 📋 Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Technologies](#technologies)
- [System Architecture](#system-architecture)
- [Getting Started](#getting-started)
  - [Prerequisites](#prerequisites)
  - [Installation](#installation)
  - [Environment Configuration](#environment-configuration)
- [Usage Guide](#usage-guide)
- [API Documentation](#api-documentation)
- [Project Structure](#project-structure)



## 🎯 Overview

Joineazy is a secure, role-based project grading portal that facilitates seamless interaction between students and professors. The platform enables students to submit individual and group projects while providing professors with powerful tools to review, grade, and manage submissions efficiently.

## ✨ Features

### Authentication & Authorization
- Secure user authentication with JWT tokens
- Role-based access control (Student/Professor)
- Dynamic navigation based on user roles
- Protected routes and API endpoints

### For Students
- View assigned projects and deadlines
- Join or create project groups
- Submit project links and documentation
- Track submission status
- View grades and feedback
- Dashboard with project overview

### For Professors
- Create and manage projects
- Configure project settings and deadlines
- Create and assign groups
- Manage group memberships
- Review student submissions
- Provide grades and detailed feedback
- Comprehensive dashboard with analytics

### System Features
- Real-time submission tracking
- Group collaboration management
- Secure file and link submissions
- Comprehensive error handling
- Responsive design for all devices
- Intuitive user interface

## 🛠 Technologies

### Frontend
- **React** - UI library
- **React Router** - Client-side routing
- **Axios** - HTTP client
- **Tailwind CSS** - Utility-first styling

### Backend
- **Node.js** - Runtime environment
- **Express** - Web framework
- **Sequelize ORM** - Database management
- **JWT** - Authentication tokens

### Database
- **PostgreSQL** - Relational database

### Development Tools
- **VS Code** - Code editor
- **Thunder Client** - API testing
- **pgAdmin** - Database administration

## 🏗 System Architecture

```
┌─────────────────┐         ┌─────────────────┐         ┌─────────────────┐
│                 │         │                 │         │                 │
│  React Frontend │◄───────►│  Express API    │◄───────►│   PostgreSQL    │
│                 │   HTTP  │                 │  ORM    │                 │
└─────────────────┘         └─────────────────┘         └─────────────────┘
        │                            │
        │                            │
        └────────── JWT Auth ────────┘
```

## 🚀 Getting Started

### Prerequisites

Ensure you have the following installed:

- **Node.js** (v16 or higher)
- **PostgreSQL** (v12 or higher)
- **npm** or **yarn** package manager
- **Git** for version control

### Installation

1. **Clone the repository**

```bash
git clone https://github.com/your-username/joineazy-portal.git
cd joineazy-portal
```

2. **Backend Setup**

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Run database migrations
npx sequelize-cli db:migrate

# (Optional) Seed the database
npx sequelize-cli db:seed:all

# Start the backend server
npm start
```

3. **Frontend Setup**

```bash
# Navigate to frontend directory (in a new terminal)
cd frontend

# Install dependencies
npm install

# Start the development server
npm start
```

### Environment Configuration

Create a `.env` file in the backend directory:

```env
# Database Configuration
DB_HOST=localhost
DB_PORT=5432
DB_NAME=joineazy_db
DB_USER=your_db_user
DB_PASSWORD=your_db_password

# JWT Configuration
JWT_SECRET=your_secret_key_here
JWT_EXPIRES_IN=24h

# Server Configuration
PORT=5000
NODE_ENV=development

# Frontend URL (for CORS)
FRONTEND_URL=http://localhost:3000
```

Create a `.env` file in the frontend directory:

```env
REACT_APP_API_URL=http://localhost:5000/api
```

## 📖 Usage Guide

### Accessing the Application

1. Open your browser and navigate to `http://localhost:3000`
2. Register a new account or login with existing credentials
3. Access features based on your role (Student/Professor)

### Student Workflow

1. Login to your account
2. View assigned projects on the dashboard
3. Join or create a group for group projects
4. Submit project links and documentation
5. Track submission status
6. View grades and feedback when available

### Professor Workflow

1. Login to your account
2. Create new projects with specifications
3. Set up groups and assign students
4. Review incoming submissions
5. Provide grades and detailed feedback
6. Monitor project completion statistics

## 📡 API Documentation

### Authentication

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Register new user |
| POST | `/api/auth/login` | User login |
| POST | `/api/auth/logout` | User logout |
| GET | `/api/auth/me` | Get current user |

### Projects

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/projects` | Fetch all projects |
| GET | `/api/projects/:id` | Get project details |
| POST | `/api/projects` | Create new project |
| PUT | `/api/projects/:id` | Update project |
| DELETE | `/api/projects/:id` | Delete project |

### Groups

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/groups/:projectId` | Get groups by project |
| POST | `/api/groups` | Create a group |
| PUT | `/api/groups/:id` | Update group |
| DELETE | `/api/groups/:id` | Delete group |
| POST | `/api/groups/:id/members` | Add member |
| DELETE | `/api/groups/:id/members/:userId` | Remove member |

### Submissions

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/submissions` | Get all submissions |
| GET | `/api/submissions/:id` | Get submission details |
| POST | `/api/submissions` | Submit a project |
| PUT | `/api/submissions/:id` | Update submission |
| DELETE | `/api/submissions/:id` | Delete submission |

### Grades

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/grades/:submissionId` | Get grades |
| POST | `/api/grades` | Submit grades |
| PUT | `/api/grades/:id` | Update grades |

For complete API documentation with request/response examples, see `/docs/API.md`

## 📁 Project Structure

```
joineazy-portal/
├── backend/
│   ├── config/
│   │   └── database.js
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── projectController.js
│   │   ├── groupController.js
│   │   ├── submissionController.js
│   │   └── gradeController.js
│   ├── middleware/
│   │   ├── auth.js
│   │   └── errorHandler.js
│   ├── models/
│   │   ├── User.js
│   │   ├── Project.js
│   │   ├── Group.js
│   │   ├── Submission.js
│   │   └── Grade.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── projectRoutes.js
│   │   ├── groupRoutes.js
│   │   ├── submissionRoutes.js
│   │   └── gradeRoutes.js
│   ├── .env
│   ├── package.json
│   └── server.js
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── common/
│   │   │   │   ├── Navbar.jsx
│   │   │   │   └── Footer.jsx
│   │   │   ├── auth/
│   │   │   │   ├── Login.jsx
│   │   │   │   └── Register.jsx
│   │   │   ├── dashboard/
│   │   │   │   ├── StudentDashboard.jsx
│   │   │   │   └── ProfessorDashboard.jsx
│   │   │   ├── projects/
│   │   │   │   ├── ProjectList.jsx
│   │   │   │   ├── ProjectCard.jsx
│   │   │   │   └── CreateProject.jsx
│   │   │   ├── groups/
│   │   │   │   ├── GroupList.jsx
│   │   │   │   └── GroupForm.jsx
│   │   │   ├── submissions/
│   │   │   │   ├── SubmissionForm.jsx
│   │   │   │   └── SubmissionList.jsx
│   │   │   └── grades/
│   │   │       ├── GradeForm.jsx
│   │   │       └── GradeView.jsx
│   │   ├── pages/
│   │   │   ├── LoginPage.jsx
│   │   │   ├── DashboardPage.jsx
│   │   │   ├── ProjectsPage.jsx
│   │   │   ├── SubmissionsPage.jsx
│   │   │   └── GradesPage.jsx
│   │   ├── services/
│   │   │   ├── api.js
│   │   │   ├── authService.js
│   │   │   ├── projectService.js
│   │   │   ├── groupService.js
│   │   │   ├── submissionService.js
│   │   │   └── gradeService.js
│   │   ├── utils/
│   │   │   ├── apiSetup.js
│   │   │   └── authHelpers.js
│   │   ├── App.jsx
│   │   ├── index.js
│   │   └── index.css
│   ├── .env
│   ├── package.json
│   └── tailwind.config.js
│
├── docs/
│   ├── API.md
│   └── DEPLOYMENT.md
│
├── .gitignore
├── README.md
└── LICENSE
```



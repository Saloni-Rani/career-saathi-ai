# CareerSaathi AI 🚀
### Discover Your Potential. Plan Your Career. Build Your Future.

CareerSaathi AI is a full-stack career guidance platform designed to help students make informed career decisions through skill assessments, personalized career recommendations, structured learning roadmaps, and interactive career guidance.

It brings career exploration and planning into one platform, helping students understand where they stand, identify areas for improvement, and take meaningful steps toward their professional goals.

<p align="center">
  <a href="https://career-saathi-ai-rho.vercel.app/">
    <strong>🌐 Explore Live Application</strong>
  </a>
</p>

---

## 📌 Table of Contents

- Overview
- Key Features
- Application Modules
- Technology Stack
- System Architecture
- Project Structure
- Getting Started
- Environment Configuration
- Running Locally
- Deployment
- Security
- Future Enhancements
- Author

---

## 🎯 Project Overview

Choosing a career can be challenging for students because they often lack clarity about their skills, interests, suitable career paths, and the steps required to reach their goals.

CareerSaathi AI aims to simplify this process by providing a centralized platform where students can:

- Evaluate their skills and interests.
- Explore potential career opportunities.
- Understand their strengths and improvement areas.
- Follow structured career development roadmaps.
- Access career guidance through an interactive counsellor.
- Track their assessment history.

**The goal:** Make career planning more structured, accessible, and student-friendly.

---

## ✨ Key Features

### 1. User Authentication
- Student and parent registration.
- Secure login using JWT authentication.
- Password hashing with bcryptjs.
- Forgot password and password reset functionality.

### 2. Career Assessment
- Interactive career assessment.
- Evaluate skills, interests, and strengths.
- Generate assessment results.
- Maintain assessment history.

### 3. Career Exploration
- Explore different professional career paths.
- Understand potential career opportunities.
- Discover directions aligned with assessment insights.

### 4. Personalized Career Roadmaps
- Generate structured career development roadmaps.
- Organize learning and career preparation steps.
- Help users understand their next steps.

### 5. AI Career Counsellor
- Interactive career guidance experience.
- Support students with career-related questions.
- Help users explore possible professional directions.

### 6. Admin Dashboard
- Dedicated administrative interface.
- View and monitor application information.
- Manage supported platform data.

---

## 🖥️ Application Preview

**Live Application:**  
https://career-saathi-ai-rho.vercel.app/

**Screenshots to add:**

| Page | Screenshot |
|---|---|
| Landing Page | Add `screenshots/home.png` |
| Registration | Add `screenshots/register.png` |
| Dashboard | Add `screenshots/dashboard.png` |
| Career Assessment | Add `screenshots/assessment.png` |
| Career Roadmap | Add `screenshots/roadmap.png` |
| Admin Dashboard | Add `screenshots/admin.png` |

*Add screenshots of the actual deployed application to make the repository more engaging.*

---

## 🛠️ Technology Stack

### Frontend
- React 19
- TypeScript
- Vite
- CSS
- Lucide React

### Backend
- Node.js
- Express.js
- TypeScript
- REST API architecture

### Database
- MongoDB Atlas
- Mongoose ODM

### Authentication & Security
- JSON Web Tokens (JWT)
- bcryptjs
- Environment variables

### Email Services
- Resend

### Deployment & Development Tools
- Vercel
- Render
- Git and GitHub
- Visual Studio Code
- npm

---

## 🏗️ System Architecture

CareerSaathi AI follows a client-server architecture.

```text
                 STUDENT / PARENT
                        |
                        v
              REACT + TYPESCRIPT
                  (Vercel)
                        |
                        v
                   REST APIs
                        |
                        v
              NODE.JS + EXPRESS
                  (Render)
                        |
              +---------+---------+
              |                   |
              v                   v
        MONGODB ATLAS        AUTHENTICATION
                              JWT + bcrypt
              |
              v
        APPLICATION DATA
        Users, Assessments,
        Career Roadmaps
```

### Application Flow

1. Users access the frontend application.
2. The frontend communicates with the backend through REST API endpoints.
3. The backend validates requests and handles application logic.
4. MongoDB Atlas stores application data.
5. Authentication is handled using JWT and password hashing.
6. The frontend displays the corresponding results and application features.

---

## 📁 Project Structure

```text
career-saathi-ai/
│
├── backend/
│   ├── src/
│   │   ├── controllers/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── utils/
│   │   └── server.ts
│   │
│   ├── package.json
│   └── tsconfig.json
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── api.ts
│   │   └── ...
│   │
│   ├── package.json
│   └── vercel.json
│
├── .gitignore
└── README.md
```

---

## ⚙️ Getting Started

Follow these steps to run CareerSaathi AI on your local machine.

### Prerequisites

Make sure you have installed:

- Node.js (LTS recommended)
- npm
- Git
- MongoDB Atlas account
- Code editor such as VS Code

### 1. Clone the Repository

```bash
git clone https://github.com/Saloni-Rani/career-saathi-ai.git

cd career-saathi-ai
```

### 2. Set Up the Backend

```bash
cd backend

npm install
```

Create a `.env` file inside the `backend` directory.

### 3. Configure Backend Environment Variables

```env
PORT=5001

MONGODB_URI=your_mongodb_connection_string

JWT_SECRET=your_secure_jwt_secret

FRONTEND_URL=http://localhost:5173

RESEND_API_KEY=your_resend_api_key
```

Replace the placeholder values with your own credentials.

**Important:** Never upload your `.env` file or expose API keys, database credentials, or JWT secrets.

### 4. Start the Backend

```bash
npm run dev
```

Backend URL:

`http://localhost:5001`

### 5. Set Up the Frontend

Open a second terminal window:

```bash
cd career-saathi-ai/frontend

npm install
```

Create a `.env.local` file inside the `frontend` directory:

```env
VITE_API_URL=http://localhost:5001
```

### 6. Start the Frontend

```bash
npm run dev
```

Frontend URL:

`http://localhost:5173`

The application should now be accessible in your browser.

---

## 🚀 Production Deployment

CareerSaathi AI is deployed using cloud hosting services.

| Layer | Platform | Purpose |
|---|---|---|
| Frontend | Vercel | React application hosting |
| Backend | Render | Express API hosting |
| Database | MongoDB Atlas | Cloud database |

**Live Links**

- Frontend: https://career-saathi-ai-rho.vercel.app/
- Backend: https://career-saathi-backend.onrender.com/

---

## 🔒 Security Practices

The project incorporates several basic application security practices:

- Password hashing using bcryptjs.
- JWT-based authentication.
- Environment-based configuration.
- Protected sensitive credentials.
- Input validation on authentication endpoints.
- CORS configuration for frontend-backend communication.

---

## 🔭 Future Enhancements

The platform can be extended with additional capabilities, including:

- Advanced AI-powered career recommendations.
- Resume analysis and improvement suggestions.
- Skill-gap analysis.
- Internship and job opportunity discovery.
- Integration with online learning platforms.
- Career progress tracking.
- Personalized certification recommendations.

---

## 👩‍💻 Author

### Saloni Rani

B.Tech – Computer Science and Engineering (Cloud Computing)  
Lovely Professional University

- **GitHub:** [Saloni-Rani](https://github.com/Saloni-Rani)
- **LinkedIn:** [Saloni Rani](https://www.linkedin.com/in/saloni-rani/)

---

## 💡 What I Learned

Building CareerSaathi AI provided practical experience in:

- Full-stack application development.
- React and TypeScript.
- REST API development using Express.
- MongoDB Atlas integration.
- Authentication and password security.
- Frontend-backend integration.
- Cloud deployment using Vercel and Render.
- Debugging production deployment issues.

---

<p align="center">
  <strong>CareerSaathi AI</strong>
  <br/>
  Your Career. Your Potential. Your Future.
  <br/><br/>
  ⭐ If you like this project, consider giving the repository a star!
</p>
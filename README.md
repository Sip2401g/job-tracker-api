# 📋 Job Application Tracker API

A REST API to track job applications built with Node.js, Express, PostgreSQL and JWT authentication.

## Tech Stack
- Node.js + Express
- PostgreSQL + Sequelize ORM
- JWT Authentication
- bcryptjs password hashing

## Features
- User registration & login
- JWT protected routes
- Create, read, update, delete job applications
- Track status — applied, interview, offer, rejected
- Application stats dashboard

## Endpoints

### Auth
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/auth/register | Register a user |
| POST | /api/auth/login | Login & get token |
| GET | /api/auth/me | Get current user |

### Jobs (Protected)
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/jobs | Get all jobs |
| GET | /api/jobs/:id | Get single job |
| POST | /api/jobs | Create a job |
| PUT | /api/jobs/:id | Update a job |
| DELETE | /api/jobs/:id | Delete a job |
| GET | /api/jobs/stats | Get stats |

## Run Locally
```bash
npm install
# create .env file with your DB credentials
npm run dev
```

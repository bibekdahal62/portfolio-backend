# Personal Portfolio Backend

Backend API for a personal portfolio website. Built with **Node.js**, **Express**, **MongoDB**, and **ES Modules**. Provides authenticated admin CRUD for projects, blogs, categories, profile, and education, plus a public contact form that sends email notifications via Resend.

---

## Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [API Endpoints](#api-endpoints)
- [Environment Variables](#environment-variables)
- [Installation & Setup](#installation--setup)
- [Authentication](#authentication)
- [Development Phases](#development-phases)
- [License](#license)

---

## Features

- **Admin authentication** – register, login, logout, change password, JWT access + refresh tokens in cookies, revoked-token blacklist.
- **Project management** – CRUD, slug generation, search/filter, pagination, Cloudinary image upload.
- **Blog CMS** – CRUD, draft/published status, Markdown storage, reading time, cover images, search/filter/pagination.
- **Categories** – CRUD with slugs, used to group blogs.
- **Profile management** – public profile, authenticated updates, image + resume uploads to Cloudinary.
- **Education** – public listing, authenticated CRUD.
- **Contact form** – public submission, admin message management (list, get, mark read, delete), email notification to admin via Resend.
- **Health checks** – root welcome route and `/api/v1/health` with database status.
- **Security** – Helmet headers, cookie parsing, Zod request validation, global error handling, request logging.

---

## Tech Stack

| Layer          | Technology                                       |
| -------------- | ------------------------------------------------ |
| Runtime        | Node.js (ES Modules)                             |
| Framework      | Express                                          |
| Database       | MongoDB (Mongoose)                               |
| Authentication | JWT (access + refresh tokens, HTTP-only cookies) |
| File storage   | Cloudinary                                       |
| Email          | Resend                                           |
| Validation     | Zod                                              |
| Security       | Helmet, cookie-parser                            |
| Logging        | Custom logger middleware                         |

---

## Project Structure

```
backend/
├── src/
│   ├── config/            # config, database, cloudinary
│   ├── controllers/       # route controllers
│   ├── libs/schemas/      # Zod validation schemas
│   ├── middlewares/       # auth, validation, error, notFound, logging, normalization
│   ├── models/            # Mongoose models
│   ├── routes/            # Express routers
│   ├── services/          # business logic
│   ├── utils/             # ApiResponse, ApiError, asyncHandler, jwt, hashToken, sendEmail, etc.
│   └── server.js          # Express app entry point
├── .env                   # environment variables (local, not committed)
├── .env.example           # example environment variables
├── package.json
├── README.md
```

## API Endpoints

Base URL: `http://localhost:8000`

### Health

| Method | Endpoint         | Auth | Description              |
| ------ | ---------------- | ---- | ------------------------ |
| GET    | `/`              | No   | Welcome / API status     |
| GET    | `/api/v1/health` | Yes  | Server + database health |

### Authentication (`/api/auth`)

| Method | Endpoint           | Auth | Description     |
| ------ | ------------------ | ---- | --------------- |
| POST   | `/login`           | No   | Admin login     |
| POST   | `/register`        | No   | Admin register  |
| POST   | `/logout`          | Yes  | Admin logout    |
| POST   | `/change-password` | Yes  | Change password |

### Projects (`/api/project`)

| Method | Endpoint           | Auth | Description                                |
| ------ | ------------------ | ---- | ------------------------------------------ |
| POST   | `/`                | Yes  | Create project (multipart: `thumbnail`)    |
| GET    | `/`                | No   | List projects (pagination, filter, search) |
| GET    | `/:slug`           | No   | Get single project                         |
| PUT    | `/:id/:slug`       | Yes  | Update project                             |
| PUT    | `/:id/:slug/image` | Yes  | Update cover image                         |
| DELETE | `/:id/:slug`       | Yes  | Delete project                             |

### Blogs (`/api/blog`)

| Method | Endpoint           | Auth | Description                             |
| ------ | ------------------ | ---- | --------------------------------------- |
| POST   | `/`                | Yes  | Create blog (multipart: `coverImage`)   |
| GET    | `/`                | No   | List blogs (pagination, filter, search) |
| GET    | `/:slug`           | No   | Get single blog                         |
| PUT    | `/:id/:slug`       | Yes  | Update blog                             |
| PUT    | `/:id/:slug/image` | Yes  | Update cover image                      |
| DELETE | `/:id/:slug`       | Yes  | Delete blog                             |

### Categories (`/api/categories`)

| Method | Endpoint     | Auth | Description         |
| ------ | ------------ | ---- | ------------------- |
| POST   | `/`          | Yes  | Create category     |
| GET    | `/`          | No   | List categories     |
| GET    | `/:slug`     | No   | Get single category |
| PUT    | `/:id/:slug` | Yes  | Update category     |
| DELETE | `/:id/:slug` | Yes  | Delete category     |

### Profile (`/api/profile`)

| Method | Endpoint     | Auth | Description                                   |
| ------ | ------------ | ---- | --------------------------------------------- |
| POST   | `/`          | Yes  | Create profile (multipart: `image`, `resume`) |
| PUT    | `/:id`       | Yes  | Update profile                                |
| PUT    | `/:id/image` | Yes  | Update profile image only                     |
| GET    | `/`          | No   | Get single profile                            |
| DELETE | `/`          | Yes  | Delete profile                                |

### Education (`/api/education`)

| Method | Endpoint | Auth | Description          |
| ------ | -------- | ---- | -------------------- |
| POST   | `/`      | Yes  | Create education     |
| GET    | `/`      | No   | List educations      |
| GET    | `/:id`   | No   | Get single education |
| PUT    | `/:id`   | Yes  | Update education     |
| DELETE | `/:id`   | Yes  | Delete education     |

### Contact / Messages (`/api/contact`)

| Method | Endpoint    | Auth | Description                                         |
| ------ | ----------- | ---- | --------------------------------------------------- |
| POST   | `/`         | No   | Submit contact form (sends email to admin)          |
| GET    | `/`         | Yes  | List messages (paginated, optional `isRead` filter) |
| GET    | `/:id`      | Yes  | Get single message                                  |
| PUT    | `/:id/read` | Yes  | Mark message as read                                |
| DELETE | `/:id`      | Yes  | Delete message                                      |

## Environment Variables

Copy `.env.example` to `.env` and fill in your values:

```env
PORT=8000

MONGODB_URI=<your-mongodb-url>

JWT_SECRET=<your-jwt-secret>

CLOUDINARY_CLOUD_NAME=<your-cloud-name>
CLOUDINARY_API_KEY=<your-api-key>
CLOUDINARY_API_SECRET=<your-api-secret>

RESEND_API_KEY=re_<your-resend-key>
EMAIL_DOMAIN=noreply@yourdomain.com
```

| Variable         | Description                                   |
| ---------------- | --------------------------------------------- |
| `PORT`           | Server port (default `8000`)                  |
| `MONGODB_URI`    | MongoDB Atlas connection string               |
| `JWT_SECRET`     | Secret for signing JWT tokens                 |
| `CLOUDINARY_*`   | Cloudinary credentials for image/file uploads |
| `RESEND_API_KEY` | Resend API key for email notifications        |
| `EMAIL_DOMAIN`   | From-email domain used by Resend              |

## Installation & Setup

1. **Clone the repository**

   ```bash
   git clone https://github.com/bibekdahal62/portfolio-backend.git
   cd portfolio-backend/backend
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Configure environment**

   ```bash
   cp .env.example .env
   # Edit .env with your credentials
   ```

4. **Run in development**

   ```bash
   npm run dev
   ```

   Server starts at `http://localhost:8000`.

5. **Run in production**
   ```bash
   npm start
   ```

### Available Scripts

| Script           | Command                           |
| ---------------- | --------------------------------- |
| `npm run dev`    | Start with nodemon (auto-restart) |
| `npm run server` | Start with node                   |
| `npm start`      | Start with node                   |

## Authentication

Admin routes are protected by JWT. The client must include the access token (typically via HTTP-only cookie set on login) with requests to protected endpoints. Invalid or missing tokens return `401 Unauthorized`.

## License

ISC

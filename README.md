# QuickBlog Full Stack

QuickBlog is a full-stack blogging platform with a React frontend and an
Express/MongoDB backend. It supports public blog browsing, comments,
admin authentication, content management, and AI-assisted blog generation.

## Tech Stack

- Frontend: React, Vite, Tailwind CSS, React Router
- Backend: Node.js, Express, MongoDB, Mongoose
- Integrations: ImageKit, Google Gemini

## Project Structure

```text
client/   React application
server/   Express API and database layer
```

## Environment Variables

Create the following files before running the app locally:

- `client/.env`
- `server/.env`

The expected variables are documented in:

- `client/.env.example`
- `server/.env.example`

## Getting Started

### 1. Install dependencies

```bash
cd client && npm install
cd ../server && npm install
```

### 2. Configure environment variables

Copy each example file and fill in your own credentials.

### 3. Start the development servers

Backend:

```bash
cd server
npm run server
```

Frontend:

```bash
cd client
npm run dev
```

## Core Features

- Browse published blogs by category
- Read individual blog posts and add comments
- Admin login and dashboard overview
- Create, publish, unpublish, and delete blog posts
- Moderate blog comments
- Generate article drafts with AI

## Deployment

The repository includes Vercel configuration files in both the `client` and
`server` directories for deployment setup.

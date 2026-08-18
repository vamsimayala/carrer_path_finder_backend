# Skill Path Finder

A full-stack application that helps users explore careers, required skills, skill gaps, learning roadmaps, recommendations, and skill resources.

## Project structure

- `frontend/` — React + Vite frontend
- `backend/` — Node.js + Express + Neo4j backend

## Run locally

### Backend

```bash
cd backend
npm install
copy .env.example .env
npm start
```

Configure the Neo4j values in `backend/.env`.

### Frontend

```bash
cd frontend
npm install
npm run dev
```

The frontend communicates with the backend API configured in `frontend/src/services/skillPathApi.js`.

## GitHub

This package intentionally excludes `.git`, `node_modules`, build output, and environment secrets.

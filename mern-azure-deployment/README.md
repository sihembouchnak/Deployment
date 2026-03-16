# MERN Dashboard for Azure Deployment Checkpoint

## Overview
Simple MERN app: React dashboard (user profile, community users, projects), Express API with MongoDB Atlas.

## Local Setup
1. MongoDB Atlas:
   - Create free cluster.
   - Whitelist IP 0.0.0.0/0 (dev only).
   - Create DB user, get connection string: mongodb+srv://<user>:<pass>@cluster.../mydb?retryWrites=true&amp;w=majority
2. Copy `.env.example` to `.env`, add `MONGODB_URI=your_atlas_uri`, `PORT=5000`
3. Install deps: `npm install`
4. Dev: `npm run dev` (frontend:3000, backend:5000)
5. Build prod: `npm run build`

## Azure Deployment (Local Git)
1. Azure Portal: Create Web App (Node 20 LTS, region).
2. Deployment Center > Source: Local Git > Get publish profile (Git URL, user/pass).
3. Local: `git clone https://<user>@<app>.azurewebsites.net/<app>.git` as `azure-repo`
4. `cd azure-repo`, copy all from mern-azure-deployment/ except node_modules/.git, update package.json start script.
5. `git add . commit -m "Deploy MERN" push`
6. Azure Config > Configuration: Add MONGODB_URI app setting (secure).
7. App URL: https://<app>.azurewebsites.net

## GitHub Submission
Create public repo, push this project (no .env), submit link.

## Files Structure
```
mern-azure-deployment/
├── README.md
├── .gitignore
├── .env.example
├── package.json
├── server/
│   ├── server.js
│   ├── package.json
│   ├── models/
│   └── routes/
└── client/
    ├── package.json
    └── src/App.js (dashboard)

# Portfolio Backend

REST API for Md Sulaiman's portfolio website.

## Tech Stack

- Node.js 24
- Express 5
- MongoDB with Mongoose
- CommonJS modules

## Getting Started

```bash
npm install
npm run dev
```

Copy `.env.example` to `.env`, then fill in the environment values locally. Never commit `.env` or secrets.

## Scripts

- `npm run dev` - start with Nodemon
- `npm start` - start with Node

## Health Check

- `GET /api/health`

The route reports database connection state and dependency availability.

## Status

Foundation and authentication development are in progress.

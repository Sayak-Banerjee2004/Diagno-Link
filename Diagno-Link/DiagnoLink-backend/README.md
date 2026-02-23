# DiagnoLink Backend (Express + MongoDB-ready)

This is the backend for `DiagnoLink-frontend-v2`.

## Folder structure

```
DiagnoLink-backend/
  src/
    config/
      db.js
    controllers/
    middlewares/
    models/
    routes/
    app.js
    server.js
  .env.example
  package.json
```

## Setup

1. Install dependencies:

```bash
cd DiagnoLink-backend
npm install
```

2. Create your `.env` file:

- Copy `.env.example` to `.env`
- Update `MONGODB_URI` if needed

3. Run the server:

```bash
npm run dev
```

Backend defaults to `http://localhost:8080`.

## Endpoints (current)

- `GET /health`
- `POST /user/signup`
- `POST /user/login`
- `GET /user/profile` (requires `Authorization: Bearer <token>`)
- `POST /user/forgot-password`
- `POST /doctor/signup`

## Adding new models

Add a new file in `src/models/` (Mongoose schema), then create a controller + route in `src/controllers/` and `src/routes/`.


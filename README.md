# Hireflow API

Recruitment pipeline tracking API built with Node.js, TypeScript, Express, and MongoDB.

The project follows a modular architecture with clear separation between routing, controllers, services, and repositories. Business logic is designed to live in services and be easy to test in isolation.

## Current Status

This is an early version of the project.

Implemented today:

- Express application bootstrap
- `GET /health` endpoint
- initial `applications` domain types, repository contract, fake repository, and service tests
- Vitest test setup
- Docker Compose setup for MongoDB and Mongo Express

Not implemented yet:

- MongoDB-backed repositories
- controllers and routes for the `applications` module
- request validation with Zod
- authentication and JWT flow

## Tech Stack

- Node.js
- TypeScript (`strict`)
- Express
- MongoDB
- Vitest

## Architecture

The intended module structure is:

```text
routes -> controller -> service -> repository
```

Current structure:

```text
src/
  app/
    createApp.ts
    server.ts
    app.test.ts
  modules/
    applications/
      applications.types.ts
      applications.repository.ts
      applications.repository.fake.ts
      applications.service.ts
      applications.service.test.ts
  shared/
    utils/
      add.ts
      add.test.ts
```

## Requirements

- Node.js 20+
- npm
- Docker and Docker Compose

## Getting Started

1. Install dependencies:

```bash
npm install
```

2. Create or update `.env`:

```env
MONGO_URI=mongodb://admin:admin@localhost:27017/hireflow?authSource=admin
JWT_SECRET=your-jwt-secret
REFRESH_TOKEN_SECRET=your-refresh-token-secret
SESSION_SECRET=your-session-secret
PORT=4000
```

3. Start MongoDB services:

```bash
docker compose up -d
```

4. Run the API in development mode:

```bash
npm run dev
```

The API will start on `http://localhost:4000` by default.

## Available Scripts

- `npm run dev` starts the development server with `tsx watch`
- `npm run build` compiles TypeScript to `dist`
- `npm start` runs the compiled application
- `npm test` runs the test suite with Vitest

## Environment Variables

- `MONGO_URI` MongoDB connection string
- `JWT_SECRET` secret for signing access tokens
- `REFRESH_TOKEN_SECRET` secret for signing refresh tokens
- `SESSION_SECRET` secret for session-related signing or encryption
- `PORT` local HTTP port for the API

## API

### Health Check

`GET /health`

Response:

```json
{
  "status": "ok"
}
```

## Testing

Run all tests:

```bash
npm test
```

Current tests focus mainly on service behavior and basic app health verification.

## Development Notes

- The project uses ESM and TypeScript with `module: "NodeNext"`
- Local imports should follow the Node ESM style used in the codebase
- Services should remain framework-agnostic and testable without Express or MongoDB
- Input validation is planned at the controller boundary with Zod

## Roadmap

- add application controllers and routes
- add Zod schemas for request validation
- add MongoDB and Mongoose persistence
- add domain errors and HTTP error mapping
- add authentication module
- expand module test coverage

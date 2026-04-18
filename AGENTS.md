# AGENTS.md

## Project Overview

This is a recruitment pipeline tracking API built with:

- Node.js (ESM)
- TypeScript (strict)
- Express
- MongoDB (Mongoose)
- Vitest (unit testing)

The architecture is modular and test-driven.

---

## Core Principles

1. Business logic MUST live in services
2. Controllers must be thin (no logic)
3. Repositories handle persistence only
4. Services must be testable without Express or DB
5. Prefer pure functions where possible
6. Always validate input at the boundary (Zod)

---

## Architecture

Each module follows:

routes -> controller -> service -> repository

Example:

modules/
applications/
applications.controller.ts
applications.service.ts
applications.repository.ts
applications.types.ts
applications.schemas.ts
applications.service.test.ts

---

## Testing Rules

- All business logic must be covered by unit tests
- Services are the primary test target
- Do NOT test implementation details
- Test behavior, not internal calls

Good:
✔ "should throw when email already exists"

Bad:
✘ "should call repository.create once"

---

## Code Style

- Use ESM (`import/export`)
- Use async/await (no .then chains)
- Use named exports
- Avoid default exports
- Keep functions small and focused
- Prefer explicit types for public APIs

---

## Error Handling

- Use custom error classes:
  - NotFoundError
  - UnauthorizedError
  - ConflictError
- Never return raw database errors
- Map errors to proper HTTP status codes

---

## Validation

- Use Zod for request validation
- Validate at controller level
- Never trust external input

---

## API Design

- RESTful endpoints
- Consistent naming
- Use proper HTTP status codes
- Return JSON only

---

## What NOT to do

- Do not put logic in controllers
- Do not access Mongoose directly from controllers
- Do not skip tests for services
- Do not mix concerns between layers

---

## When generating code (for AI agents)

Always:

- follow existing structure
- add types
- add tests for services
- keep controllers minimal
- reuse patterns from existing modules

## Documentation (JSDoc)

All public functions, especially in services, must include JSDoc comments.

JSDoc should describe:

- what the function does (business purpose)
- input parameters
- return value
- possible errors

Use JSDoc especially for:

- service methods
- complex business logic
- functions with side effects

Do NOT add JSDoc to trivial or obvious functions.

---

### Required JSDoc format

Use:

/\*\*

- Short description of what the function does.
-
- Detailed explanation if needed.
-
- @param paramName - description of the parameter
- @param paramName2 - description
- @returns description of return value
- @throws {ErrorType} when something goes wrong
  \*/

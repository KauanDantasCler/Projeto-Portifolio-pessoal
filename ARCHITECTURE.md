# Architecture

```
src/
  app/        # Routes, metadata and Server Actions (delivery layer)
  features/   # Front-end modules: portfolio, admin and shared UI
  server/     # Server-only code: auth, database, repositories, services and validation
  shared/     # Framework-agnostic types and utilities
```

Dependency direction:

`app -> features / server -> shared`

Client Components must not import from `server`. Data access belongs in a repository; a service exposes the use case consumed by server pages. Server Actions validate input, enforce authorization, trigger revalidation and delegate persistence work.

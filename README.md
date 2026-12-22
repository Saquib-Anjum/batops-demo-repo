# TaskFlow

TaskFlow is a local task management API for tracking personal work queues. It supports owner-scoped CRUD, completion tracking, filtered lists and a dashboard. Records live in memory and disappear on restart.

## Run locally

Use Node.js 22 and npm. Run `npm install`, then `npm run dev` for watch mode. For a compiled run, use `npm run build` followed by `npm start`.

The server binds to 127.0.0.1. Copy [.env.example](.env.example) to `.env` to override PORT (default 3000). Keep this fixture local: mock identity headers are not real authentication. Do not expose it publicly or store sensitive data.

## HTTP contract

Send `X-User-Id: nova` or `X-User-Id: orbit` on API calls. Use JSON for request bodies.

| Method | Path | Expected result |
| --- | --- | --- |
| GET | /health | 200, public status check |
| POST | /api/tasks | 201, created task |
| GET | /api/tasks | 200, items, total, page and limit |
| GET | /api/tasks/:id | 200, one task |
| PATCH | /api/tasks/:id | 200, updated task |
| DELETE | /api/tasks/:id | 204, no body |
| PATCH | /api/tasks/:id/complete | 200, completed task with timestamp |
| GET | /api/stats | 200, total, completed and completionRate (rounded percentage, zero when empty) |

Example creation body:

```json
{ "title": "Review invoices", "description": "December", "priority": "high" }
```

Titles are required on creation and unique per owner after trimming and ignoring case. Description defaults to an empty string. Status accepts pending (default), in_progress or completed. Priority accepts low, medium (default) or high. Patch any subset of these four fields. The server manages id, ownerId, createdAt, updatedAt and completedAt. Timestamps use ISO 8601; incomplete tasks have a null completedAt.

Lists accept status and priority together, in creation order. For example, `/api/tasks?priority=high&page=1&limit=20` uses the default page and size. Total counts all matching records before pagination.

Errors return an error string in JSON: 400 invalid input, 401 unknown identity, 403 another owner's task, 404 missing task, 409 title conflict, 500 unexpected failure.

## Development

The Express 5 application uses TypeScript, Vitest and Supertest. Tests reset storage between cases and require no running service.

- `npm run typecheck` checks application types without emitting files.
- `npm test` runs the API contract suite.
- `npm run test:coverage` writes LCOV to `coverage/lcov.info`.
- `npm run lint` runs ESLint on source and tests.

GitHub Actions uses Node 22. For optional SonarQube Cloud analysis, supply organization and project identifiers in [sonar-project.properties](sonar-project.properties) and provide authentication through the scanner environment.

# UCF Digital Operations Platform

Starter implementation for the Ujemen Children Foundation (UCF) digital operations blueprint.

## Applications
- `apps/web`: public UCF website (Next.js App Router).
- `apps/api`: REST API (NestJS) and Prisma data layer.
- `packages/contracts`: shared API contracts (reserved).
- `infrastructure`: local PostgreSQL and Redis services.

## Prerequisites
- Node.js 22 LTS
- npm 10+
- Docker Desktop / Docker Engine

## Local setup
1. Copy `.env.example` to `.env` at the repository root.
2. Start infrastructure: `docker compose up -d`.
3. Install dependencies: `npm install`.
4. Generate Prisma client: `npm run db:generate`.
5. Apply the initial development migration: `npm run db:migrate`.
6. Start the API: `npm run dev:api`.
7. In another terminal start the website: `npm run dev:web`.

Web: http://localhost:3000  
API: http://localhost:4000/api/v1/health

## Important
This is the first implementation foundation, not a production-ready deployment. Authentication, MFA,
record-level authorization, safeguarding case isolation, secure object storage, audit coverage,
backup restoration, and UCF acceptance testing must be completed before real beneficiary data is entered.

Do not put real child, guardian, financial, donor, or incident data into a local development environment.
Use synthetic test records only.

## Next implementation milestones
1. Confirm UCF's approved page mockups, privacy notices, role permissions and financial approval thresholds.
2. Complete identity/authentication and permission guards.
3. Implement the 14 blueprint forms as versioned workflows.
4. Implement beneficiary lifecycle and committee decision history.
5. Implement education, guardian, visits, mentorship and safeguarding.
6. Implement finance, procurement, personnel, donors, media and reports.
7. Complete security, UAT, backup restore and handover.

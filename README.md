# Ironreign Strength Club

Full-stack gym management platform.

## Architecture

- `frontend/`: Angular application (planned migration from the supplied Ironreign HTML prototype).
- `backend/`: Spring Boot REST API.
- Supabase PostgreSQL: persistence layer, accessed from Spring Boot only.

## Security

Never commit Supabase service-role keys, database passwords, JWT secrets, or `.env` files. Configure secrets through environment variables.

## Project status

Initial scaffold. The supplied prototype is being decomposed into Angular pages/components and Spring Boot APIs in subsequent commits.

# Architecture

```text
Browser (Angular)
      |
      | HTTPS / REST + JWT
      v
Spring Boot API
      |
      | JDBC / PostgreSQL
      v
Supabase PostgreSQL
```

Angular never connects directly to the database with privileged credentials. Spring Boot owns validation, authorization, business rules, and persistence.

## Initial domain areas

- Enquiry: name, phone, requested plan, status, created timestamp.
- Member: name, phone, active plan, membership start/end dates, status.
- Membership plan: name, monthly price, description, active flag.
- Admin user: encoded password and role; JWT-secured admin endpoints.

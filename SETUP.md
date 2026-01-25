# Setup Guide

## Quick Start Commands

### 1. Install Dependencies

```bash
npm install
```

### 2. Create Database

```sql
CREATE DATABASE erpdb_appointment CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

### 3. Configure Environment

Copy `.env.example` to `.env` and update with your MySQL credentials:

```bash
cp .env.example .env
```

### 4. Run Migrations

```bash
npm run migration:run
```

### 5. Seed Database (Optional)

```bash
npm run seed
```

This will create:

- 1 Company (Sample Company)
- 1 Branch (Main Branch)
- 1 Admin User (admin@samplecompany.com / admin123)

### 6. Start Development Server

```bash
npm run start:dev
```

## Access Points

- **API Base URL**: http://localhost:3000/api
- **Swagger Docs**: http://localhost:3000/api/docs

## Testing the API

### Create a Company

```bash
curl -X POST http://localhost:3000/api/companies \
  -H "Content-Type: application/json" \
  -d '{
    "company_name": "Elf Station Inc.",
    "short_name": "Elf",
    "status": "Active"
  }'
```

### Get All Companies

```bash
curl http://localhost:3000/api/companies
```

### Get Company by ID

```bash
curl http://localhost:3000/api/companies/1
```

## Project Structure Summary

✅ **BaseEntity** - All entities extend this with audit fields
✅ **BaseRepository** - Common repository methods
✅ **Response Interceptor** - Global response formatting
✅ **Audit Subscriber** - Global audit field management
✅ **Module Subscribers** - Per-entity lifecycle logging
✅ **Migrations** - Database schema migrations
✅ **Seeders** - Initial data seeding
✅ **Swagger** - API documentation
✅ **Clean Architecture** - DDD-style module structure

## Next Steps

1. Create Branch and Users modules with full CRUD (similar to Company module)
2. Implement authentication/authorization
3. Add request context service for audit fields (created_by, updated_by)
4. Add exception filters for error handling
5. Add custom decorators as needed

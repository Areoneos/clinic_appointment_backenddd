# Clinic Appointment Backend

A NestJS backend application built with Clean Architecture / Domain-Driven Design principles, featuring TypeORM, MySQL, Swagger documentation, and comprehensive audit logging.

## 🏗️ Architecture

This project follows **Clean Architecture / DDD** principles with the following structure:

```
src/
 ├── config/              # Configuration files
 ├── common/              # Shared utilities
 │    ├── base/          # BaseEntity and BaseRepository
 │    ├── interceptors/  # Response interceptor
 │    ├── subscribers/   # Global audit subscriber
 │    ├── decorators/    # Custom decorators
 │    └── filters/       # Exception filters
 ├── database/
 │    ├── migrations/    # TypeORM migrations
 │    ├── seeders/       # Database seeders
 │    └── data-source.ts # TypeORM data source
 ├── modules/            # Feature modules (DDD)
 │    ├── company/
 │    │    ├── domain/           # Entities
 │    │    ├── application/     # Services & DTOs
 │    │    ├── infrastructure/   # Repositories & Subscribers
 │    │    └── presentation/     # Controllers
 │    ├── branch/
 │    └── users/
 ├── app.module.ts
 └── main.ts
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or higher)
- MySQL (v8.0 or higher)
- npm or yarn

### Installation

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd clinic_appointment_backend
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Set up environment variables**

   ```bash
   cp .env.example .env
   ```

   Edit `.env` with your database credentials:

   ```env
   PORT=3000
   NODE_ENV=development

   DB_HOST=localhost
   DB_PORT=3306
   DB_USERNAME=root
   DB_PASSWORD=your_password
   DB_DATABASE=erpdb_appointment
   ```

4. **Create the database**

   ```sql
   CREATE DATABASE erpdb_appointment CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
   ```

5. **Run migrations**

   ```bash
   npm run migration:run
   ```

6. **Seed the database (optional)**

   ```bash
   npm run seed
   ```

7. **Start the development server**
   ```bash
   npm run start:dev
   ```

The application will be available at:

- **API**: http://localhost:3000/api
- **Swagger Documentation**: http://localhost:3000/api/docs

## 📦 Available Scripts

- `npm run start` - Start the application
- `npm run start:dev` - Start in development mode with hot-reload
- `npm run start:debug` - Start in debug mode
- `npm run start:prod` - Start in production mode
- `npm run build` - Build the application
- `npm run migration:generate` - Generate a new migration
- `npm run migration:run` - Run pending migrations
- `npm run migration:revert` - Revert the last migration
- `npm run seed` - Run database seeders
- `npm run lint` - Run ESLint
- `npm run test` - Run unit tests
- `npm run test:e2e` - Run end-to-end tests

## 🗄️ Database

### Entities

#### BaseEntity

All entities extend `BaseEntity` which includes:

- `id` - Primary key (auto-increment)
- `created_by` - User who created the record
- `created_at` - Creation timestamp
- `updated_by` - User who last updated the record
- `updated_at` - Last update timestamp
- `deleted_by` - User who deleted the record
- `deleted_at` - Soft delete timestamp

#### Company

- `company_name` - Company name
- `short_name` - Short name
- `company_description` - Description
- `company_logo` - Logo URL
- `status` - Status (active/inactive)

#### Branch

- `company_id` - Foreign key to Company
- `branch_code` - Unique branch code
- `branch_name` - Branch name
- `muni_city` - Municipality/City
- `province` - Province
- `zipcode` - ZIP code
- `email_add` - Email address
- `telephone` - Telephone number
- `cellphone` - Cellphone number
- `date_establishment` - Establishment date
- `is_main` - Is main branch flag

#### Users

- `branch_id` - Foreign key to Branch
- `user_id` - Unique user ID
- `email` - Email address (unique)
- `password` - Hashed password
- `last_name` - Last name
- `first_name` - First name
- `middle_name` - Middle name
- `suffix` - Name suffix
- `is_admin` - Admin flag
- `salt` - Password salt

## 🔧 Features

### Global Response Interceptor

All API responses are automatically formatted as:

```json
{
  "statusCode": 200,
  "message": "Successfully Created",
  "data": {}
}
```

### Entity Subscribers

- **AuditSubscriber**: Global subscriber for audit fields (created_at, updated_at, etc.)
- **Module Subscribers**: Per-entity subscribers for logging lifecycle events

### Soft Deletes

All entities support soft deletes via the `deleted_at` field.

### Swagger Documentation

Interactive API documentation available at `/api/docs` with:

- Bearer token authentication support
- Request/response schemas
- Try-it-out functionality

## 📝 API Endpoints

### Companies

- `GET /api/companies` - Get all companies
- `GET /api/companies/:id` - Get company by ID
- `POST /api/companies` - Create a new company
- `PATCH /api/companies/:id` - Update a company
- `DELETE /api/companies/:id` - Soft delete a company

## 🧪 Testing

### Unit Tests

```bash
npm run test
```

### E2E Tests

```bash
npm run test:e2e
```

## 📚 Technologies

- **NestJS** - Progressive Node.js framework
- **TypeORM** - ORM for TypeScript
- **MySQL** - Relational database
- **Swagger** - API documentation
- **class-validator** - Validation decorators
- **class-transformer** - Object transformation
- **bcrypt** - Password hashing

## 🏛️ Architecture Principles

- **Clean Architecture**: Separation of concerns with domain, application, infrastructure, and presentation layers
- **Domain-Driven Design**: Business logic centered around domain entities
- **Repository Pattern**: Data access abstraction
- **Dependency Inversion**: High-level modules don't depend on low-level modules
- **SOLID Principles**: Single Responsibility, Open/Closed, Liskov Substitution, Interface Segregation, Dependency Inversion

## 📄 License

This project is private and proprietary.

## 👥 Contributors

- Development Team

---

For more information, visit the [Swagger Documentation](http://localhost:3000/api/docs) when the server is running.

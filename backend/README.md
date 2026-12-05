# VKR Marketplace API

Backend service for the marketplace application developed as part of a university diploma thesis. It is included in the parent repository as an archive and reference implementation.

The API is built with NestJS, TypeORM, MySQL, Redis, and JWT authentication. It provides user registration and authentication, product browsing and recommendations, order creation, and uploaded-image delivery.

## Requirements

- Node.js and npm
- MySQL
- Redis

## Getting started

1. Install dependencies:

   ```bash
   npm install
   ```

2. Copy `.env.example` to `.env` and replace all placeholder values with your local configuration.

3. Create the MySQL database and optionally import `vkr_marketplace.sql`, which contains an archived database dump.

4. Start the API in development mode:

   ```bash
   npm run start:dev
   ```

The server listens on the port specified by `APP_PORT` (default: `8080`). API routes use the `/api` prefix. Swagger documentation is available at `/api/swagger` while the server is running.

## Available scripts

```bash
npm run start:dev       # Run with file watching
npm run build           # Compile the project
npm run start:prod      # Run the compiled application
npm run test            # Run tests
npm run lint            # Run ESLint with automatic fixes
```

## Database migrations

```bash
npm run typeorm:migration:generate --name=MigrationName
npm run typeorm:migration:create --name=MigrationName
npm run typeorm:migration:run
npm run typeorm:migration:revert:last
```

Build the project before running or reverting migrations, as the migration commands use the compiled configuration in `dist/`.

## Environment variables

The required variable names and safe placeholders are listed in `.env.example`. Never commit a real `.env` file or production credentials.

## Notes

`storage/` and `vkr_marketplace.sql` are intentionally committed as archived project assets. This backend is a diploma-thesis artifact and is not maintained as a production service.

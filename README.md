# Finance Management API

A robust RESTful API built for managing financial records with complete Role-Based Access Control (RBAC).

## Technology Stack

- **Runtime Environment:** Node.js
- **Language:** TypeScript
- **Framework:** Express.js
- **Database ORM:** Prisma
- **Database:** SQLite (Configured for immediate local testing)
- **Validation:** Zod

## System Flow & Authentication Architecture

The application dictates control access across three different administrative tiers: `ADMIN`, `ANALYST`, and `VIEWER`. 

1. **Authentication Flow:** Users must authenticate via the `/api/auth/login` endpoint using their credentials. The server validates the request and issues a stateless JSON Web Token (JWT).
2. **Authorization Middleware:** Every protected route passes through two middleware stages:
   - `authenticate`: Validates the JWT and extracts the user context payload.
   - `authorize(roles)`: Ensures the extracted user identity holds the requisite role necessary to perform the action.
3. **Data Consistency:** Financial records are automatically associated with user IDs. Operations impacting multiple records are aggregated securely on the data tier.

## Getting Started

### Local Setup & Secondary Testing Database

To simplify local evaluation, the project utilizes an embedded SQLite database (`dev.db`). This acts as an immediate secondary testing database, removing the need for external PostgreSQL/MySQL containers during assessment. You can wipe the `dev.db` file at any time to reset the testing environment.

1. Install module dependencies:
   ```bash
   npm install
   ```

2. Establish the environment configuration by copying the example environment file:
   ```bash
   cp .env.example .env
   ```

3. Initialize the database schema and synchronize Prisma models:
   ```bash
   npx prisma generate
   npx prisma db push
   ```

4. Launch the application in development mode:
   ```bash
   npm run dev
   ```
   The service will mount successfully on `http://localhost:3000`.

---

## API Testing Guide (Postman / REST Clients)

You can evaluate the application's RBAC implementation and business logic utilizing any standard HTTP client. Ensure you target the base path: `http://localhost:3000/api`.

### 1. Environment Configuration
To maintain an efficient testing flow, it is recommended to bind your authentication token to an environment variable in your REST client.

1. Define a variable `baseUrl`: `http://localhost:3000/api`
2. Define an empty variable `token`.

### 2. User Provisioning
Begin by provisioning an initial administrative user.

**Endpoint:** `POST {{baseUrl}}/auth/register`
**Payload:**
```json
{
  "name": "Admin User",
  "email": "admin@local.test",
  "password": "Password123",
  "role": "ADMIN"
}
```

### 3. Client Authentication
Acquire a session token to initiate authorized requests.

**Endpoint:** `POST {{baseUrl}}/auth/login`
**Payload:**
```json
{
  "email": "admin@local.test",
  "password": "Password123"
}
```
*Capture the `token` string returned in the JSON response payload and apply it as a `Bearer Token` Authorization header for all subsequent HTTP requests.*

### 4. Operations on Financial Records
Record modification endpoints enforce strict `ADMIN` restrictions. Read endpoints execute globally across all tiers.

**Create Record (Requires ADMIN)**
* **Endpoint:** `POST {{baseUrl}}/records`
* **Payload:**
```json
{
  "amount": 2500.00,
  "type": "INCOME",
  "category": "Salary",
  "date": "2026-04-05T10:00:00.000Z",
  "notes": "Initial test record"
}
```

**Fetch Records Dashboard Summary (Requires ADMIN or ANALYST)**
* **Endpoint:** `GET {{baseUrl}}/dashboard/summary`
* **Response:** Returns aggregated fiscal summaries (Total Income, Total Expense, Balance).

### 5. Evaluating RBAC Restrictions

To verify the systemic security blocks, provision a user with constrained permissions and attempt administrative tasks.

1. Execute `POST {{baseUrl}}/auth/register` defining the `role` as `"VIEWER"`.
2. Authenticate as the newly created viewer via `POST {{baseUrl}}/auth/login`. Ensure you update your HTTP client's Bearer token to reflect this new session.
3. Validate restriction by triggering an administrative endpoint, such as parsing user directories: `GET {{baseUrl}}/users`.
4. Expect a standard `403 Forbidden` response confirming successful permission gating.

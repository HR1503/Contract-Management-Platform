# Contract Management Platform

A full-stack contract management system with blueprint templates, contract lifecycle management, and a comprehensive dashboard.

## Tech Stack

### Backend
- **Java 17** with **Spring Boot 3.2**
- **Spring Data JPA** for database operations
- **PostgreSQL** for data persistence
- **Maven** for dependency management
- **Lombok** for reducing boilerplate
- **Validation API** for request validation

### Frontend
- **React 18** with **TypeScript**
- **Vite** for fast development
- **Axios** for API calls
- **React Router** for navigation
- **Tailwind CSS** for styling

## Architecture Overview

### Backend Architecture
```
backend/
├── controller/     # REST API endpoints
├── service/        # Business logic
├── repository/     # Data access layer
├── model/          # JPA entities
├── dto/            # Data transfer objects
├── exception/      # Custom exceptions
└── config/         # Configuration classes
```

### Database Schema

**blueprints**
- id (UUID, PK)
- name (VARCHAR)
- description (TEXT)
- created_at (TIMESTAMP)
- updated_at (TIMESTAMP)

**blueprint_fields**
- id (UUID, PK)
- blueprint_id (UUID, FK)
- field_type (ENUM: TEXT, DATE, SIGNATURE, CHECKBOX)
- label (VARCHAR)
- position_x (INTEGER)
- position_y (INTEGER)
- field_order (INTEGER)

**contracts**
- id (UUID, PK)
- name (VARCHAR)
- blueprint_id (UUID, FK)
- status (ENUM: CREATED, APPROVED, SENT, SIGNED, LOCKED, REVOKED)
- created_at (TIMESTAMP)
- updated_at (TIMESTAMP)

**contract_field_values**
- id (UUID, PK)
- contract_id (UUID, FK)
- blueprint_field_id (UUID, FK)
- value (TEXT)

### Contract Lifecycle State Machine

```
CREATED → APPROVED → SENT → SIGNED → LOCKED
    ↓         ↓
  REVOKED   REVOKED
```

**Rules:**
- CREATED can transition to: APPROVED, REVOKED
- APPROVED can transition to: SENT, REVOKED
- SENT can transition to: SIGNED, REVOKED
- SIGNED can transition to: LOCKED
- LOCKED and REVOKED are terminal states

## API Design

### Blueprint APIs

**POST /api/blueprints**
- Create a new blueprint with fields
- Request: `{ name, description, fields: [{ fieldType, label, positionX, positionY }] }`
- Response: Created blueprint with ID

**GET /api/blueprints**
- List all blueprints
- Response: Array of blueprints

**GET /api/blueprints/{id}**
- Get blueprint details with fields
- Response: Blueprint with fields array

**PUT /api/blueprints/{id}**
- Update blueprint
- Request: Same as POST

**DELETE /api/blueprints/{id}**
- Delete blueprint (if no contracts exist)

### Contract APIs

**POST /api/contracts**
- Create contract from blueprint
- Request: `{ name, blueprintId, fieldValues: [{ blueprintFieldId, value }] }`
- Response: Created contract

**GET /api/contracts**
- List all contracts with filtering
- Query params: `status`, `blueprintId`
- Response: Array of contracts with blueprint info

**GET /api/contracts/{id}**
- Get contract details
- Response: Contract with field values

**PUT /api/contracts/{id}/status**
- Transition contract status
- Request: `{ status }`
- Response: Updated contract
- Validates state transitions

**GET /api/contracts/dashboard**
- Get dashboard statistics
- Response: `{ active, pending, signed, total }`

## Setup Instructions

### Prerequisites
- Java 17 or higher
- Maven 3.8+
- PostgreSQL 14+
- Node.js 18+
- npm or yarn

### Database Setup

1. Install PostgreSQL and create database:
```bash
createdb contract_management
```

2. Update `backend/src/main/resources/application.properties`:
```properties
spring.datasource.url=jdbc:postgresql://localhost:5432/contract_management
spring.datasource.username=your_username
spring.datasource.password=your_password
```

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies and run:
```bash
mvn clean install
mvn spring-boot:run
```

Backend will start on `http://localhost:8080`

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file:
```
VITE_API_BASE_URL=http://localhost:8080/api
```

4. Start development server:
```bash
npm run dev
```

Frontend will start on `http://localhost:5173`

## Usage

1. **Create Blueprint**: Navigate to "Blueprints" → "Create New" and define your contract template with fields
2. **Create Contract**: Select a blueprint and fill in the field values
3. **Manage Lifecycle**: Use action buttons to transition contract through states
4. **Dashboard**: View all contracts filtered by status (Active/Pending/Signed)

## Assumptions and Trade-offs

### Assumptions
1. **Authentication**: Not implemented (can be mocked). All users have full access.
2. **Field Positioning**: Using simple x/y coordinates. Could be enhanced with drag-drop UI.
3. **Single Tenant**: No multi-tenancy support in current version.
4. **Signature Field**: Stored as text (could be enhanced with actual signature capture).
5. **Concurrent Updates**: Basic optimistic locking via updated_at timestamp.

### Trade-offs
1. **PostgreSQL over NoSQL**: Chose relational DB for ACID compliance and complex queries on lifecycle states.
2. **Embedded Field Values**: Stored in separate table for flexibility vs denormalization for performance.
3. **REST over GraphQL**: Simpler implementation, adequate for CRUD operations.
4. **Monolithic over Microservices**: Appropriate for assignment scope, easier to deploy.
5. **Server-side Validation**: All lifecycle rules enforced in backend for security.

### Design Decisions
1. **UUID Primary Keys**: Better for distributed systems and security.
2. **Enum for Status**: Type-safe state management.
3. **Soft Delete**: Blueprints can only be deleted if no contracts reference them.
4. **Immutable Locked Contracts**: Once locked, no modifications allowed.
5. **Audit Timestamps**: All entities track created_at and updated_at.

## API Documentation

Swagger UI available at: `http://localhost:8080/swagger-ui.html`

## Testing

Run backend tests:
```bash
cd backend
mvn test
```

Run frontend tests:
```bash
cd frontend
npm test
```

## Docker Setup (Recommended)

The easiest way to run the entire application is using Docker Compose:

```bash
# Build and start all services
docker compose up --build

# Or run in detached mode
docker compose up --build -d
```

This will start three services:
- **PostgreSQL** on port 5432
- **Backend API** on port 8080
- **Frontend** on port 5173

Access the application at: http://localhost:5173

To stop the services:
```bash
docker compose down

# To remove volumes as well
docker compose down -v
```

## Future Enhancements

1. Role-based access control (Approver, Signer, Admin)
2. Contract version history and audit trail
3. Email notifications on status changes
4. PDF generation from contracts
5. Advanced search and filtering
6. Bulk operations
7. Contract templates with pre-filled values
8. Real-time collaboration
9. Document attachment support
10. Analytics and reporting dashboard

## License

MIT

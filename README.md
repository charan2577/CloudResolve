# CloudResolve

### Cloud Incident Management System

**Monitor. Manage. Resolve.**

![React](https://img.shields.io/badge/React-Frontend-61DAFB?logo=react)
![Node.js](https://img.shields.io/badge/Node.js-22.x-339933?logo=node.js)
![Express](https://img.shields.io/badge/Express-Backend-000000?logo=express)
![MongoDB](https://img.shields.io/badge/MongoDB-Database-47A248?logo=mongodb)
![Tests](https://img.shields.io/badge/Tests-46%20Passed-brightgreen)
![Build](https://img.shields.io/badge/Build-Passing-brightgreen)
![ESLint](https://img.shields.io/badge/ESLint-Passing-4B32C3)
![Security](https://img.shields.io/badge/npm%20Audit-0%20Vulnerabilities-brightgreen)

---

## Live Deployment

CloudResolve is deployed on Render and connected to MongoDB Atlas.

| Resource | URL |
|---|---|
| Live Application | [Launch CloudResolve](https://cloudresolve-7cc5.onrender.com) |
| Backend API | [Backend Service](https://cloudresolve-backend.onrender.com) |
| API Health Check | [Check Server Status](https://cloudresolve-backend.onrender.com/api/health) |
| Source Code | [GitHub Repository](https://github.com/charan2577/CloudResolve) |

### Deployment Architecture

- **Frontend:** React + Vite, hosted on Render Static Site.
- **Backend:** Node.js + Express, hosted on Render Web Service.
- **Database:** MongoDB Atlas.
- **Authentication:** JWT-based authentication.
- **Communication:** HTTPS REST API.

### Try the Application

1. Open the live application.
2. Create a new account.
3. Sign in to your workspace.
4. Create, manage, and resolve cloud incidents.
5. Explore dashboard analytics and incident history.

### Live Deployment Verification

- User registration and authentication: Passed
- Incident creation: Passed
- Incident status updates: Passed
- Incident resolution: Passed
- Incident deletion: Passed
- Dashboard analytics: Passed
- Database persistence: Passed
- Incognito browser access: Passed

> **Note:** The backend uses Render's free hosting tier.
> After inactivity, the initial request may take 50 seconds
> or longer while the server starts. If a request times out,
> wait and retry.

---
## 1. Project Overview

CloudResolve is a full-stack cloud incident management application
developed as part of the Frigga Cloud Labs Software Developer Intern
Technical Assessment.

The application provides a centralized interface for recording,
tracking, managing and resolving cloud infrastructure and application
incidents.

Users can create incidents, assign priorities, update incident statuses,
document resolution activities and monitor incident statistics through
an interactive dashboard.

CloudResolve combines secure authentication, RESTful APIs, persistent
database storage, responsive frontend design and automated testing
within a modular MERN stack architecture.

## 2. Problem Statement

Cloud infrastructure and applications can experience operational
issues such as database failures, network outages, security incidents
and service interruptions.

Without a structured incident management system, tracking these issues,
prioritizing resolutions and maintaining incident history can become
difficult.

CloudResolve addresses this problem by providing:

- Centralized incident management.
- Priority-based incident classification.
- Incident lifecycle tracking.
- Resolution history and documentation.
- Interactive operational analytics.
- Secure, user-specific incident workspaces.

## 3. Key Features

### Authentication and Authorization

- User registration and login.
- JWT-based authentication.
- Password hashing using bcrypt.
- Protected frontend routes.
- Protected backend API endpoints.
- Session persistence across page refreshes.
- User-specific data isolation.
- Authentication rate limiting.

### Incident Management

- Create new incidents.
- View existing incidents.
- Edit incident information.
- Delete incidents with confirmation.
- Assign affected services.
- Categorize incidents.
- Assign incident priorities.
- Track incident status.
- Record resolution notes.
- Maintain status change history.
- Automatically maintain resolution timestamps.

### Incident Priorities

| Priority | Description |
|----------|-------------|
| Low | Minor issue with limited impact |
| Medium | Issue requiring attention |
| High | Significant operational impact |
| Critical | Severe service disruption requiring urgent attention |

### Incident Lifecycle

```mermaid
flowchart LR
    A[Open] --> B[In Progress]
    B --> C[Resolved]
    C --> D[Closed]
```

The diagram represents a typical incident lifecycle. The application
also supports reopening incidents and other status changes.

### Incident Categories

- Network
- Database
- Security
- Application
- Infrastructure
- Other

### Interactive Dashboard

- Total incident count.
- Open incident count.
- In-progress incident count.
- Resolved incident count.
- Critical incident count.
- Incident resolution rate.
- Priority distribution chart.
- Category distribution chart.
- Recent incidents.
- Dashboard refresh functionality.

The resolution rate is calculated using the number of resolved and
closed incidents divided by the total incident count.

### Search and Filtering

- Keyword-based incident search.
- Filter by priority.
- Filter by status.
- Filter by category.
- Combined filtering.
- Empty-state feedback.

### User Experience

- Responsive desktop and mobile layouts.
- Interactive navigation sidebar.
- Visual priority and status badges.
- Toast notifications.
- Loading and empty states.
- Form validation.
- Confirmation dialogs.
- Custom application branding.
- User-friendly error messages.

## 4. Technology Stack

### Frontend

| Technology | Purpose |
|------------|---------|
| React | Component-based user interface |
| Vite | Development server and production build |
| React Router | Client-side routing |
| Axios | HTTP requests and API integration |
| Recharts | Interactive data visualization |
| Lucide React | Application icons |
| React Hot Toast | User notifications |
| CSS3 | Responsive layouts and styling |

### Backend

| Technology | Purpose |
|------------|---------|
| Node.js | JavaScript runtime |
| Express.js | RESTful API development |
| Mongoose | MongoDB object modeling |
| JSON Web Token | Authentication |
| bcryptjs | Password hashing |
| Helmet | HTTP security headers |
| CORS | Cross-origin request configuration |
| Express Rate Limit | Authentication rate limiting |
| dotenv | Environment configuration |

### Database and Development Tools

| Technology | Purpose |
|------------|---------|
| MongoDB Atlas | Cloud-hosted database |
| Git | Version control |
| GitHub | Source code hosting |
| VS Code | Development environment |
| CodeZero | AI-assisted software development |
| npm Workspaces | Monorepo dependency management |
| ESLint | Frontend code quality |
| Node.js Test Runner | Automated testing |
| Supertest | HTTP API testing |

## 5. System Architecture

CloudResolve follows a modular client-server architecture with
separation of frontend, backend and database responsibilities.

```mermaid
flowchart TD
    U[User] --> F[React Frontend]
    F --> R[React Router]
    F --> S[Axios API Service]
    S --> E[Express REST API]
    E --> M[Authentication and Security Middleware]
    M --> C[Controllers]
    C --> D[Mongoose Models]
    D --> DB[(MongoDB Atlas)]
    DB --> D
    D --> C
    C --> E
    E --> S
    S --> F
```

### Application Layers

1. Presentation Layer

   React components, pages, layouts, forms and dashboard charts
   provide the user interface.

2. API Communication Layer

   Axios services handle frontend-to-backend communication,
   authentication headers and API error handling.

3. Application Layer

   Express routes and controllers implement authentication,
   incident management and dashboard analytics.

4. Security Layer

   JWT authentication, authorization middleware, input validation,
   password hashing, rate limiting and HTTP security headers
   protect application operations.

5. Data Layer

   Mongoose models provide structured data validation and
   persistent storage in MongoDB.

## 6. Project Structure

```text
CloudResolve/
├── client/
│   ├── public/
│   │   └── cloudresolve.svg
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   │   └── ProtectedRoute.jsx
│   │   ├── context/
│   │   │   ├── AuthContext.jsx
│   │   │   └── auth-context.js
│   │   ├── hooks/
│   │   │   └── useAuth.js
│   │   ├── layouts/
│   │   │   └── DashboardLayout.jsx
│   │   ├── pages/
│   │   │   ├── Dashboard.jsx
│   │   │   ├── Incidents.jsx
│   │   │   ├── IncidentForm.jsx
│   │   │   ├── IncidentDetails.jsx
│   │   │   ├── Login.jsx
│   │   │   └── Register.jsx
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   ├── .env.example
│   ├── eslint.config.js
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
│
├── server/
│   ├── src/
│   │   ├── config/
│   │   │   └── db.js
│   │   ├── controllers/
│   │   │   ├── authController.js
│   │   │   └── incidentController.js
│   │   ├── middleware/
│   │   │   └── authMiddleware.js
│   │   ├── models/
│   │   │   ├── User.js
│   │   │   └── Incident.js
│   │   ├── routes/
│   │   │   ├── authRoutes.js
│   │   │   └── incidentRoutes.js
│   │   ├── app.js
│   │   └── index.js
│   ├── tests/
│   │   ├── app.test.js
│   │   └── integration.test.js
│   ├── .env.example
│   └── package.json
│
├── docs/
│   └── screenshots/
│       ├── dashboard-overview.png
│       ├── dashboard-analytics.png
│       ├── incidents.png
│       ├── create-incident.png
│       ├── incident-details.png
│       ├── edit-incident.png
│       ├── login.png
│       └── register.png
│
├── .gitignore
├── package.json
├── package-lock.json
└── README.md
```

The tree highlights the main application files and directories.

## 7. Database Design

### User Model

| Field | Description |
|-------|-------------|
| name | User's display name |
| email | Unique registered email address |
| password | Securely hashed password |
| createdAt | Account creation timestamp |
| updatedAt | Account update timestamp |

### Incident Model

| Field | Description |
|-------|-------------|
| title | Incident title |
| description | Detailed incident information |
| service | Affected cloud service |
| priority | Low, Medium, High or Critical |
| status | Open, In Progress, Resolved or Closed |
| category | Incident classification |
| createdBy | Reference to the incident owner |
| resolutionNotes | Resolution documentation |
| resolvedAt | Resolution timestamp |
| statusHistory | Historical status changes |
| createdAt | Incident creation timestamp |
| updatedAt | Last modification timestamp |

### Database Relationship

```mermaid
erDiagram
    USER ||--o{ INCIDENT : creates

    USER {
        ObjectId id
        string name
        string email
        string password
        datetime createdAt
        datetime updatedAt
    }

    INCIDENT {
        ObjectId id
        ObjectId createdBy
        string title
        string description
        string service
        string priority
        string status
        string category
        string resolutionNotes
        datetime resolvedAt
        datetime createdAt
        datetime updatedAt
    }
```

Each incident belongs to a registered user. Ownership checks ensure
that users cannot access or modify another user's incidents.

## 8. Getting Started

### Prerequisites

Install or configure the following:

- Node.js 22.x
- npm 10.x
- Git
- MongoDB Atlas account or a local MongoDB instance

Development environment used:

- Node.js v22.19.0
- npm v10.9.3
- Windows
- Visual Studio Code

### Step 1: Clone the Repository

Clone this repository using the GitHub Code menu.

Navigate into the cloned CloudResolve directory:

```bash
cd CloudResolve
```

### Step 2: Install Dependencies

```bash
npm install
```

The project uses npm workspaces to manage frontend and backend
dependencies from the root directory.

### Step 3: Configure Backend Environment Variables

For Windows PowerShell:

```powershell
Copy-Item server/.env.example server/.env
```

For Linux or macOS:

```bash
cp server/.env.example server/.env
```

Update `server/.env`:

```env
PORT=3001
CLIENT_URL=http://localhost:5173,http://localhost:4173
MONGODB_URI=mongodb://127.0.0.1:27017/cloudresolve
JWT_SECRET=replace_with_your_secure_random_secret
```

For MongoDB Atlas, replace `MONGODB_URI` with your own connection
string and ensure that your IP address and database user have
appropriate access.

Generate a secure JWT secret using:

```bash
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
```

Copy the generated value into the JWT_SECRET environment variable.

Never commit actual environment files or database credentials.

### Step 4: Configure Frontend Environment Variables

For Windows PowerShell:

```powershell
Copy-Item client/.env.example client/.env
```

For Linux or macOS:

```bash
cp client/.env.example client/.env
```

Configure `client/.env`:

```env
VITE_API_URL=http://localhost:3001/api
```

### Step 5: Start the Application

From the root directory:

```bash
npm run dev
```

This starts the frontend and backend concurrently.

| Service | Address |
|---------|---------|
| Frontend | http://localhost:5173 |
| Backend | http://localhost:3001 |
| Health Check | http://localhost:3001/api/health |

### Run Services Separately

Frontend:

```bash
npm run dev --workspace=client
```

Backend:

```bash
npm run dev --workspace=server
```

### Step 6: Use the Application

1. Open the frontend in your browser.
2. Create a new account.
3. Sign in using your registered credentials.
4. Create your first incident.
5. Update the incident status and resolution notes.
6. View the dashboard analytics.

No predefined account is required.

## 9. API Documentation

Base URL:

```text
http://localhost:3001/api
```

### Public Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /health | Check backend availability |
| POST | /auth/register | Register a new user |
| POST | /auth/login | Authenticate a user |

### Protected Incident Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /incidents | Retrieve user incidents |
| POST | /incidents | Create a new incident |
| GET | /incidents/stats | Retrieve dashboard statistics |
| GET | /incidents/:id | Retrieve a specific incident |
| PUT | /incidents/:id | Update an incident |
| DELETE | /incidents/:id | Delete an incident |

Protected endpoints require the following header:

```http
Authorization: Bearer <JWT_TOKEN>
```

### Registration Request Example

```json
{
  "name": "Example User",
  "email": "user@example.com",
  "password": "ExamplePassword123"
}
```

### Login Request Example

```json
{
  "email": "user@example.com",
  "password": "ExamplePassword123"
}
```

### Create Incident Request Example

```json
{
  "title": "Production Database Connection Failure",
  "description": "Database connection timeouts are affecting application availability.",
  "service": "MongoDB Atlas",
  "priority": "Critical",
  "status": "Open",
  "category": "Database"
}
```

### Search and Filter Example

```http
GET /api/incidents?search=database&priority=Critical&status=Open
```

Supported query parameters:

- search
- priority
- status
- category

### HTTP Response Codes

| Status Code | Description |
|-------------|-------------|
| 200 | Successful request |
| 201 | Resource created |
| 400 | Invalid request or validation error |
| 401 | Authentication required or invalid credentials |
| 404 | Resource or route not found |
| 409 | Duplicate registration |
| 413 | Request body too large |
| 429 | Too many authentication attempts |
| 500 | Internal server error |

## 10. Application Screenshots

The screenshots below demonstrate the application using synthetic
incident records created for testing and demonstration.

### Dashboard Overview

Displays key incident metrics and operational statistics.

![Dashboard Overview](docs/screenshots/dashboard-overview.png)

### Dashboard Analytics

Displays priority distribution, category distribution, resolution
performance and recent incidents.

![Dashboard Analytics](docs/screenshots/dashboard-analytics.png)

### All Incidents

Provides centralized incident management with search, filtering,
priority indicators, status badges and action controls.

![All Incidents](docs/screenshots/incidents.png)

### Create Incident

Allows users to create incidents with relevant service information,
priority, category and status.

![Create Incident](docs/screenshots/create-incident.png)

### Incident Details

Displays incident information, resolution notes and status history.

![Incident Details](docs/screenshots/incident-details.png)

### Edit Incident

Allows users to update incident information and document resolutions.

![Edit Incident](docs/screenshots/edit-incident.png)

### Login Page

Provides authentication for registered users.

![Login Page](docs/screenshots/login.png)

### Registration Page

Allows new users to create an account.

![Registration Page](docs/screenshots/register.png)

## 11. Testing and Quality Assurance

CloudResolve includes automated API tests and database integration
tests using the Node.js built-in test runner and Supertest.

### Run Automated Tests

Ensure the backend environment is configured and MongoDB is
accessible.

```bash
npm test --workspace=server
```

The integration tests create isolated temporary test accounts and
incident records and attempt to clean up those records after execution.

Use a dedicated test database where possible. Interrupted test runs
may leave temporary records.

### Automated Test Coverage

The test suite verifies:

- Backend health endpoint.
- Registration validation.
- Successful user registration.
- Duplicate account prevention.
- Successful login.
- Invalid credential handling.
- Missing authentication tokens.
- Invalid authentication tokens.
- Protected endpoint access.
- Incident creation.
- Incident retrieval.
- Incident updates.
- Incident deletion.
- Search functionality.
- Filtering functionality.
- Status history tracking.
- Resolution timestamp handling.
- Dashboard statistics.
- Cross-user data isolation.
- Invalid route handling.
- Malformed JSON handling.
- HTTP security headers.

### Final Test Results

Verified on December 18, 2026.

| Metric | Result |
|--------|--------|
| Total reported tests, including integration parent | 46 |
| Passed | 46 |
| Failed | 0 |
| Cancelled | 0 |
| Skipped | 0 |
| Success Rate | 100% |
| Execution Time | 4.81 seconds |

```text
tests 46
pass 46
fail 0
cancelled 0
skipped 0
todo 0
duration_ms 4812.7728
```

### Manual Functional Testing

| Test Scenario | Result |
|---------------|--------|
| User registration | Passed |
| User login with demo account | Passed |
| Create incident | Passed |
| View incident | Passed |
| Edit incident | Passed |
| Delete incident | Passed |
| Delete confirmation | Passed |
| Keyword search | Passed |
| Priority filtering | Passed |
| Status filtering | Passed |
| Category filtering | Passed |
| Status history | Passed |
| Resolution notes | Passed |
| Dashboard analytics | Passed |
| Logout | Passed |
| Protected route navigation | Passed |
| Responsive mobile layout simulation | Passed |
| Production preview login | Passed |

Mobile responsiveness was evaluated using Chrome DevTools device
simulation rather than a physical mobile device.

An earlier browser login attempt with an initial test account failed,
although direct API authentication succeeded. A newly registered
demo account successfully completed the browser authentication and
incident management workflows. The original discrepancy was not
conclusively diagnosed.

### Frontend Code Quality

```bash
npm run lint --workspace=client
```

Final result:

- ESLint errors: 0
- ESLint warnings: 0

### Dependency Security Audit

```bash
npm audit
```

Final result:

```text
found 0 vulnerabilities
```

The audit reflects the dependency advisory information available at
the time of verification and is not a complete security assessment.

## 12. Production Build

Build the frontend:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview --workspace=client
```

The production preview is available at:

```text
http://localhost:4173
```

Keep the backend running while using the production preview.

### Build Optimization

The frontend uses Vite manual chunk configuration to separate major
dependencies into dedicated JavaScript bundles.

| Bundle | Size |
|--------|------|
| Application | 45.02 kB |
| Icons | 12.84 kB |
| HTTP Client | 60.08 kB |
| Vendor | 83.42 kB |
| React Vendor | 263.69 kB |
| Charts | 385.16 kB |
| CSS | 27.24 kB |

Final production build:

- Build status: Successful
- Build duration: 5.91 seconds
- Chunk-size warnings: None

The chunking strategy eliminates the previous oversized individual
bundle warning and supports separate dependency caching.

## 13. Security Implementation

CloudResolve implements the following security measures:

- Password hashing using bcrypt.
- JWT-based authentication.
- JWT expiration.
- Authentication middleware.
- User-specific incident ownership validation.
- Password exclusion from normal user queries.
- Authentication rate limiting.
- Helmet HTTP security headers.
- Configurable CORS origins.
- Request body size limits.
- Input validation.
- MongoDB schema validation.
- Escaped search expressions.
- Centralized API error handling.
- Environment-based credential management.
- Git exclusion of private environment files.

Database credentials and JWT secrets are not included in the
repository.

The database account is configured with application-specific
database permissions.

For a production deployment, additional measures such as HTTPS,
secure HttpOnly cookie-based authentication, enhanced monitoring
and a comprehensive security review should be considered.

## 14. AI-Assisted Development Experience

### CodeZero Integration

CodeZero was used through its Visual Studio Code extension as an
AI-assisted development tool during the CloudResolve project.

The development workflow involved:

1. Defining project requirements.
2. Providing structured implementation instructions.
3. Reviewing generated implementation plans.
4. Executing selected development tasks.
5. Inspecting generated code.
6. Independently verifying implementation behavior.
7. Correcting issues where necessary.
8. Performing automated and manual testing.

### Task 1: Project Initialization

Objective:

Create a structured MERN monorepo foundation.

CodeZero contribution:

- Generated the initial implementation plan.
- Created the root package configuration.
- Created the initial README.
- Created Git exclusion rules.

Independent verification:

- Inspected the generated package.json.
- Verified npm workspace configuration.
- Reviewed development and build scripts.
- Checked environment file exclusion.

Outcome:

Established a structured foundation for frontend and backend
development.

### Task 2: Express Backend Initialization

Objective:

Create the initial Express application structure and server entry
point.

CodeZero contribution:

- Generated the initial Express application files.
- Established the backend application foundation.

Independent verification:

- Reviewed server initialization and module imports.
- Identified an incorrect application import and initialization
  configuration.
- Manually corrected the server entry point.
- Verified the backend health endpoint.

Outcome:

The Express server started successfully and provided a working
health-check endpoint.

### Task 3: User Database Model

Objective:

Create a structured Mongoose model for registered users.

CodeZero contribution:

- Generated the User schema.
- Added field validation.
- Configured email uniqueness.
- Excluded password fields from normal queries.
- Enabled timestamps.

Independent verification:

- Inspected schema definitions.
- Reviewed password field selection behavior.
- Verified account creation and duplicate account handling through
  API tests.

Outcome:

Established a validated user data model supporting authentication.

### Task 4: Authentication Controller

Objective:

Implement user registration and login functionality.

CodeZero contribution:

- Generated registration logic.
- Generated login logic.
- Integrated password hashing.
- Integrated JWT generation.
- Added authentication error responses.

Independent verification:

- Reviewed password handling.
- Verified successful registration.
- Verified login and JWT generation.
- Tested incorrect credentials.
- Checked that password information was not exposed in API responses.

Outcome:

Implemented working registration and authentication endpoints.

### Task 5: Authentication Review and Improvement

Objective:

Review and improve the generated authentication implementation.

CodeZero contribution:

- Reviewed authentication input validation.
- Improved email normalization.
- Added password length restrictions.
- Improved duplicate account handling.
- Improved authentication error responses.

Independent verification:

- Inspected the revised controller.
- Verified explicit password selection during login.
- Checked successful and unsuccessful authentication requests.
- Executed automated authentication tests.

Outcome:

Improved authentication validation and error handling.

### AI-Assisted Development Challenges

During development, the AI provider's daily request limit was
reached.

To maintain progress, development continued through manual
implementation, code inspection, debugging and ChatGPT-assisted
guidance.

The remaining incident management features, frontend interfaces,
automated tests, build optimization and final documentation were
implemented outside the CodeZero task execution workflow.

AI-generated code was treated as a starting point rather than an
automatically verified solution.

### Lessons Learned

- AI-generated code requires independent verification.
- Structured prompts improve implementation relevance.
- Small, focused development tasks simplify debugging.
- Automated testing is essential for validating generated code.
- Environment configuration requires careful management.
- Developers remain responsible for application behavior,
  security and code quality.

## 15. Technical Challenges and Solutions

| Challenge | Solution |
|-----------|----------|
| Incorrect backend initialization | Corrected module imports and server startup logic |
| MongoDB connection configuration | Verified connection URI and environment variables |
| Authentication security | Added password hashing, JWT verification and protected routes |
| User data isolation | Applied incident ownership checks to database operations |
| Incident lifecycle tracking | Implemented status history and resolution timestamps |
| Frontend API integration | Centralized Axios services and authentication headers |
| Frontend lint warnings | Refactored authentication context and adjusted lint configuration |
| Large JavaScript bundle warning | Configured dependency-based Vite chunks |
| Production preview CORS issue | Configured allowed development and preview origins |
| AI provider request limits | Continued with manual implementation and verification |

## 16. Current Limitations

CloudResolve is a functional, publicly deployed assessment project
and is not yet an enterprise-grade incident management platform.

Current limitations include:

- Incidents are created manually rather than automatically
  collected from cloud monitoring services.
- Incident workspaces are user-specific rather than shared across
  teams.
- JWT tokens are stored in browser localStorage.
- Dashboard statistics are calculated from the user's incident
  records without a dedicated analytics service.
- Large incident datasets would benefit from pagination and
  database-side aggregation.
- Mobile testing was performed using browser device simulation.
- The backend uses Render's free hosting tier, which may introduce
  cold-start delays of 50 seconds or more after inactivity.
- The deployment is intended for assessment and demonstration
  purposes rather than high-availability enterprise workloads.

## 17. Future Enhancements

Potential future improvements include:

- Role-based access control.
- Team-based incident management.
- Incident assignment and escalation.
- Email and notification alerts.
- Real-time updates using WebSockets.
- AWS, Azure and Google Cloud monitoring integration.
- Automated incident detection.
- SLA tracking.
- Mean Time to Resolution analytics.
- Incident report export.
- Pagination and advanced search.
- Docker containerization.
- CI/CD automation.
- Scalable cloud infrastructure with high availability.
- Dedicated application monitoring and alerting.
- Secure cookie-based authentication.

## 18. Assessment Deliverables

| Deliverable | Status |
|-------------|--------|
| Functional MERN application | Completed |
| React frontend | Completed |
| Express REST API | Completed |
| MongoDB integration | Completed |
| Authentication and authorization | Completed |
| Incident CRUD operations | Completed |
| Dashboard analytics | Completed |
| Input validation and error handling | Completed |
| Automated testing (46 passing tests) | Completed |
| Responsive design | Completed |
| Production build verification | Completed |
| Environment configuration templates | Completed |
| Application screenshots | Completed |
| AI development experience documentation | Completed |
| Public GitHub repository | Completed |
| Live frontend deployment on Render | Completed |
| Live backend deployment on Render | Completed |
| Cloud database connectivity | Completed |
| Live end-to-end functionality testing | Completed |
| Database persistence verification | Completed |
| Public accessibility and incognito testing | Completed |

## 19. Developer

**Thummala Charan Kumar**

- B.Tech Computer Science and Engineering
- GITAM University, Bengaluru
- Project: CloudResolve
- Assessment: Frigga Cloud Labs Software Developer Intern
- Development period: December 2026

## 20. Conclusion

CloudResolve demonstrates the development of a complete MERN stack
application with secure authentication, persistent database storage,
incident lifecycle management, interactive analytics and responsive
user interfaces.

The project emphasizes modular architecture, code quality,
problem-solving, automated testing and responsible AI-assisted
software development.

The final application was independently verified through automated
API tests, database integration tests, manual browser workflows,
frontend linting, dependency auditing and production build validation.

---

**CloudResolve — Monitor. Manage. Resolve.**

Developed by Thummala Charan Kumar.
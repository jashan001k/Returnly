<p align="center">
  <img src="screenshots/banner.svg" alt="Returnly banner" width="100%"/>
</p>

<h1 align="center">Returnly</h1>
<p align="center"><b>Smart Warranty &amp; Return Management System</b></p>

<p align="center">
  <img src="https://img.shields.io/badge/Java-21-ED8B00?style=flat-square&logo=openjdk&logoColor=white" />
  <img src="https://img.shields.io/badge/Spring%20Boot-3.3.2-6DB33F?style=flat-square&logo=springboot&logoColor=white" />
  <img src="https://img.shields.io/badge/MongoDB-7.x-47A248?style=flat-square&logo=mongodb&logoColor=white" />
  <img src="https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=black" />
  <img src="https://img.shields.io/badge/Vite-6-646CFF?style=flat-square&logo=vite&logoColor=white" />
  <img src="https://img.shields.io/badge/TailwindCSS-3.4-38BDF8?style=flat-square&logo=tailwindcss&logoColor=white" />
  <img src="https://img.shields.io/badge/JWT-Auth-000000?style=flat-square&logo=jsonwebtokens&logoColor=white" />
  <img src="https://img.shields.io/badge/License-MIT-blue?style=flat-square" />
</p>

<p align="center">
  Track every purchase, monitor warranty coverage, and manage return &amp; warranty claims — all from
  one premium, glassmorphism-styled dashboard.
</p>

---

## Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Architecture](#architecture)
- [Screenshots](#screenshots)
- [Folder Structure](#folder-structure)
- [Getting Started](#getting-started)
  - [Option A — Run with Docker Compose](#option-a--run-with-docker-compose-recommended)
  - [Option B — Run locally (single Spring Boot process)](#option-b--run-locally-single-spring-boot-process)
  - [Option C — Run frontend & backend separately (development)](#option-c--run-frontend--backend-separately-development)
- [Default Login](#default-login)
- [Environment Variables](#environment-variables)
- [API Documentation](#api-documentation)
- [API Endpoints Summary](#api-endpoints-summary)
- [Postman Collection](#postman-collection)
- [Design Decisions](#design-decisions)
- [License](#license)

---

## Overview

**Returnly** helps people and small businesses stop losing money on missed warranty windows and
mismanaged returns. Register a product once — brand, price, purchase date, warranty length — and
Returnly automatically tracks the coverage window, surfaces items that are about to expire, and lets
you raise & track return or warranty-claim requests through to resolution, with an admin workflow for
approving or rejecting claims.

## Features

- 🔐 **JWT authentication** — register/login, stateless sessions, role-based access (`USER` / `ADMIN`)
- 📦 **Product & warranty tracking** — purchase date, warranty length, auto-computed expiry & days remaining
- ⏰ **Expiring-soon detection** — instantly see what needs attention in the next 30 days
- 🔁 **Return & warranty claim workflow** — raise requests, admins approve/reject/complete with comments
- 📊 **Live analytics dashboard** — status breakdown, category distribution, and 6-month registration trend charts
- 🔎 **Search, sort & pagination** across products and requests
- 🌓 **Dark / light mode** with persisted preference
- 💎 **Premium glassmorphism SaaS UI** — animated, responsive, built with Framer Motion
- 🍞 **Toast notifications**, **loading skeletons**, and confirm dialogs throughout
- 📖 **Interactive Swagger/OpenAPI docs** generated straight from the code
- 🛡️ **Centralized validation & exception handling** — consistent JSON error shape across the entire API
- 🚀 **Single-run experience** — `mvn spring-boot:run` serves the built React app *and* the API on one port

## Tech Stack

**Backend**
| Layer | Technology |
|---|---|
| Language / Runtime | Java 21 |
| Framework | Spring Boot 3.3.2 (Web, Security, Validation, Data MongoDB) |
| Database | MongoDB |
| Auth | Spring Security + JWT (jjwt) |
| Docs | springdoc-openapi (Swagger UI) |
| Build | Maven (+ `frontend-maven-plugin` for the single-run experience) |

**Frontend**
| Layer | Technology |
|---|---|
| Library | React 19 |
| Build tool | Vite 6 |
| Styling | Tailwind CSS 3 (glassmorphism, dark mode via `class` strategy) |
| Routing | React Router 6 |
| HTTP | Axios (with JWT interceptor) |
| Forms | React Hook Form |
| Animation | Framer Motion |
| Charts | Recharts |
| Notifications | react-hot-toast |
| Icons | lucide-react |

> **Architecture rule:** the backend intentionally uses a plain **Controller → Service → Repository**
> layering with **constructor injection only**. There is no Lombok, no separate DTO layer, and no
> mapper classes — the MongoDB documents (`User`, `Product`, `ReturnRequest`) are validated with
> Bean Validation and used directly as request/response bodies (sensitive fields like `password` are
> hidden via `@JsonProperty(access = WRITE_ONLY)` rather than a parallel DTO class).

## Architecture

```
┌──────────────────────────┐        HTTPS / JSON        ┌───────────────────────────────┐
│   React 19 SPA (Vite)    │ ───────────────────────────▶│      Spring Boot 3 API        │
│  Router · Axios · RHF    │ ◀───────────────────────────│  Controller → Service → Repo  │
│  Tailwind · Framer · Rch │        JWT Bearer token      │  Spring Security + JWT filter │
└──────────────────────────┘                              └───────────────┬───────────────┘
        ▲  served as static resources by Spring Boot                      │
        │  after `mvn package` (single port, single process)              ▼
        │                                                        ┌─────────────────┐
        └────────────────────────────────────────────────────────│    MongoDB       │
                                                                   │ users/products/  │
                                                                   │ return_requests  │
                                                                   └─────────────────┘
```

```
Client Request
     │
     ▼
JwtAuthFilter  ──▶ validates Bearer token, populates SecurityContext
     │
     ▼
@RestController  ──▶ @Valid request binding (Bean Validation)
     │
     ▼
Service layer  ──▶ business rules, ownership checks, status transitions
     │
     ▼
Repository (Spring Data MongoDB)
     │
     ▼
GlobalExceptionHandler ──▶ uniform ErrorResponse JSON on any failure
```

## Screenshots

> The images below are UI mockups generated for this repository (recreating the actual glassmorphism
> layout, colors, and components shipped in `frontend/src`) — replace them with real screenshots taken
> from your running instance whenever convenient.

| Dashboard | Products |
|---|---|
| ![Dashboard](screenshots/dashboard.svg) | ![Products](screenshots/products.svg) |

| Return Requests | Login (Dark Mode) |
|---|---|
| ![Returns](screenshots/returns.svg) | ![Login](screenshots/login-dark.svg) |

## Folder Structure

```
returnly/
├── backend/                          # Spring Boot 3 REST API (Java 21)
│   ├── src/main/java/com/returnly/
│   │   ├── config/                   # Security, OpenAPI, Web (SPA forwarding), DataInitializer
│   │   ├── controller/                # REST controllers (Auth, Product, ReturnRequest, Dashboard, User)
│   │   ├── exception/                 # GlobalExceptionHandler + custom exceptions + ErrorResponse
│   │   ├── model/                     # MongoDB documents: User, Product, ReturnRequest, enums
│   │   ├── repository/                # Spring Data MongoDB repositories
│   │   ├── security/                  # JWT filter/util, UserDetailsService, CurrentUserProvider
│   │   ├── service/                   # Business logic (Controller → Service → Repository)
│   │   └── ReturnlyApplication.java
│   ├── src/main/resources/
│   │   ├── application.yml
│   │   └── static/                    # React production build is copied here at package time
│   ├── Dockerfile
│   └── pom.xml
│
├── frontend/                          # React 19 + Vite SPA
│   ├── src/
│   │   ├── api/axios.js               # Axios instance with JWT interceptor
│   │   ├── context/                   # AuthContext, ThemeContext
│   │   ├── components/
│   │   │   ├── layout/                # AppLayout, Sidebar, Topbar, ProtectedRoute
│   │   │   ├── ui/                    # Cards, Modals, Skeletons, Pagination, Badges…
│   │   │   └── charts/                # Recharts dashboard visualizations
│   │   ├── pages/                     # Landing, Login, Register, Dashboard, Products, Returns…
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── index.html
│   ├── tailwind.config.js
│   └── vite.config.js
│
├── screenshots/                       # README screenshots / banner
├── docker-compose.yml                 # MongoDB + backend (serving frontend) in one command
├── postman_collection.json            # Full Postman collection for the API
├── README.md
└── LICENSE
```

## Getting Started

### Prerequisites

- **Docker & Docker Compose** *(easiest way to run everything)*, **or**
- **Java 21**, **Maven 3.9+**, **Node.js 20+** and a local/remote **MongoDB** instance for a manual run

### Option A — Run with Docker Compose (recommended)

This builds the React frontend, packages it into the Spring Boot jar, and starts MongoDB — all in one
command. No local Java/Node install required.

```bash
git clone <your-repo-url> returnly
cd returnly
docker compose up --build
```

Once it's up:
- App (frontend + API): **http://localhost:8080**
- Swagger UI: **http://localhost:8080/swagger-ui.html**
- MongoDB: **mongodb://localhost:27017/returnly**

### Option B — Run locally (single Spring Boot process)

This is the "single-run experience": Maven builds the frontend and copies it into
`backend/src/main/resources/static`, so one process serves both the UI and the API.

```bash
# 1) Start MongoDB locally, e.g.:
docker run -d --name returnly-mongo -p 27017:27017 mongo:7

# 2) Build & run (Node/npm are auto-downloaded by frontend-maven-plugin — no manual npm install needed)
cd backend
mvn clean package
mvn spring-boot:run
```

Open **http://localhost:8080** — the compiled React app and the `/api/**` endpoints are both served
from this one port.

### Option C — Run frontend & backend separately (development)

Best for active development with hot reload.

```bash
# Terminal 1 — backend
cd backend
mvn spring-boot:run
# API available at http://localhost:8080/api, MongoDB must already be running

# Terminal 2 — frontend
cd frontend
npm install
npm run dev
# Vite dev server at http://localhost:5173, proxies /api to http://localhost:8080
```

## Default Login

On first boot (against an empty database), `DataInitializer` seeds two accounts so the app is usable
immediately, with zero manual setup:

| Account | Email | Password | What you'll see |
|---|---|---|---|
| **Demo user** | `demo@returnly.dev` | `Demo@123` | 8 pre-loaded products (mix of active, expiring-soon and expired warranties) and 4 return requests covering every status (pending, approved, rejected, completed) — dashboard charts and lists are populated right away |
| **Administrator** | `admin@returnly.dev` | `Admin@123` | Empty product list (admins manage, not own, products) but can see and act on **every** user's return requests from "Manage Requests" |

Log in as the demo user first to see the full experience without adding anything yourself. Regular
accounts created via **Register** start empty, same as a brand-new admin.

Seeding is idempotent — it only runs once, the first time the app starts against a fresh/empty
MongoDB. Restarting the app afterwards won't duplicate or reset this data.

## Environment Variables

Configured in `backend/src/main/resources/application.yml`, all overridable via environment variables:

| Variable | Default | Description |
|---|---|---|
| `SERVER_PORT` | `8080` | Port the Spring Boot app listens on |
| `MONGODB_URI` | `mongodb://localhost:27017/returnly` | MongoDB connection string |
| `JWT_SECRET` | *(pre-set dev key)* | Base64-encoded HMAC signing key — **change in production** |
| `JWT_EXPIRATION_MS` | `86400000` (24h) | JWT token lifetime in milliseconds |
| `CORS_ALLOWED_ORIGINS` | `http://localhost:5173,http://localhost:8080` | Comma-separated allowed origins |

## API Documentation

Once the backend is running, interactive Swagger docs are available at:

```
http://localhost:8080/swagger-ui.html
```

Raw OpenAPI spec: `http://localhost:8080/v3/api-docs`

All endpoints (except `/api/auth/**`) require a `Authorization: Bearer <token>` header, obtained from
`/api/auth/login` or `/api/auth/register`.

## API Endpoints Summary

| Method | Endpoint | Description | Access |
|---|---|---|---|
| POST | `/api/auth/register` | Register a new account, returns a JWT | Public |
| POST | `/api/auth/login` | Authenticate, returns a JWT | Public |
| GET | `/api/users/me` | Get current user profile | Authenticated |
| PUT | `/api/users/me` | Update name / password | Authenticated |
| GET | `/api/products` | List products (search, sort, paginate) | Authenticated |
| GET | `/api/products/expiring-soon` | Products expiring within N days | Authenticated |
| GET | `/api/products/{id}` | Get a single product | Owner / Admin |
| POST | `/api/products` | Register a new product | Authenticated |
| PUT | `/api/products/{id}` | Update a product | Owner / Admin |
| DELETE | `/api/products/{id}` | Delete a product | Owner / Admin |
| GET | `/api/returns` | List return requests (filter by status, paginate) | Authenticated |
| GET | `/api/returns/{id}` | Get a single return request | Owner / Admin |
| POST | `/api/returns` | Raise a return / warranty claim request | Authenticated |
| PATCH | `/api/returns/{id}/status` | Approve / reject / complete a request | Admin only |
| DELETE | `/api/returns/{id}` | Cancel a pending request | Owner / Admin |
| GET | `/api/dashboard/stats` | Aggregated stats for charts & summary cards | Authenticated |

## Postman Collection

Import [`postman_collection.json`](postman_collection.json) into Postman. It includes requests for
every endpoint above, with a `{{token}}` / `{{adminToken}}` variable that's auto-populated by test
scripts on the **Login** requests, plus `{{productId}}` / `{{returnId}}` chaining for the full
create → read → update → delete flow.

## Design Decisions

- **No Lombok / DTOs / Mappers** — MongoDB documents double as request/response models, kept lean
  with Bean Validation annotations; sensitive fields use Jackson's `@JsonProperty(access = WRITE_ONLY)`
  instead of a parallel response type.
- **Constructor injection only** — every `@Service`/`@Controller`/`@Component` wires its dependencies
  through the constructor, no field injection.
- **Stateless JWT auth** — no server-side sessions; a single `JwtAuthFilter` populates the Spring
  Security context per request.
- **Single deployable artifact** — the `frontend-maven-plugin` + `maven-resources-plugin` combo in
  `backend/pom.xml` builds the SPA and copies it into `static/`, so `java -jar returnly-backend.jar`
  is enough to run the whole product.

## License

Released under the [MIT License](LICENSE).

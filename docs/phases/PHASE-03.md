# Phase 3: Corporate Product

## Objective

Transform Coffee Break from an Eterosoft experiment into a deployable corporate product with multi-tenant support.

## Scope

### Authentication & Users
- Employee login (OAuth or SSO)
- Employee profiles
- Company association
- Invitation system

### Multi-Tenant Architecture
- Company accounts
- Tenant isolation
- Company branding (logo, colors, welcome message)
- Tenant-specific room configurations

### Backend Infrastructure
- Next.js API routes → NestJS migration
- PostgreSQL database
- Redis for sessions/caching
- Object storage for assets
- NestJS API for business logic

### Corporate Customization
- Company logo on entry screen
- Company color theming
- Custom welcome message
- Configurable coffee menu
- Configurable room elements
- Company-branded environment

### Administration
- Tenant admin portal
- User management
- Analytics dashboard
- Asset management

### Deployment
- Staging environment
- CI/CD pipeline
- Production deployment
- Monitoring (error tracking, telemetry)
- Security controls

### Future Considerations
- Multiplayer foundation
- WebSocket architecture
- Authoritative server
- Room/session management
- Security implications

## URL Architecture Options

```
Option A: Subdomains
company-a.coffeebreak.app
company-b.coffeebreak.app

Option B: Sub-paths
coffeebreak.app/company-a
coffeebreak.app/company-b

Option C: Dedicated domains
company-a-coffeebreak.com
```

## Architecture Diagram

```
                    ┌─────────────────┐
                    │   CDN / Edge    │
                    └────────┬────────┘
                             │
                    ┌────────▼────────┐
                    │   Next.js App   │
                    │   (Frontend)    │
                    └────────┬────────┘
                             │
              ┌──────────────┼──────────────┐
              │              │              │
     ┌────────▼────────┐     │    ┌────────▼────────┐
     │  Application    │     │    │  3D Experience   │
     │  (App Router)   │     │    │  (R3F Canvas)   │
     └────────┬────────┘     │    └──────────────────┘
              │              │
     ┌────────▼────────┐     │
     │   NestJS API    │◄────┘
     │   (Backend)     │
     └────────┬────────┘
              │
    ┌─────────┴─────────┐
    │                    │
┌───▼───┐         ┌──────▼──────┐
│Postgres│        │    Redis    │
│  DB   │         │   Cache     │
└───────┘         └─────────────┘
```

## Tasks (Draft)

### P3-001: Authentication System
Implement employee authentication

### P3-002: Database Schema
Design and implement PostgreSQL schema

### P3-003: Tenant Model
Multi-tenant data isolation

### P3-004: Company Branding API
Endpoints for company customization

### P3-005: NestJS Integration
Migrate/replace API routes with NestJS

### P3-006: Admin Portal
Tenant administration interface

### P3-007: CI/CD Pipeline
Automated testing and deployment

### P3-008: Production Deployment
Production infrastructure

### P3-009: Monitoring
Error tracking and telemetry

### P3-010: Security Hardening
Security review and hardening

## Dependencies

- P3-001: P1-024, P2-014
- P3-002: P3-001
- P3-003: P3-002
- P3-004: P3-003
- P3-005: P3-004
- P3-006: P3-005
- P3-007: P3-006
- P3-008: P3-007
- P3-009: P3-008
- P3-010: P3-009

## Explicitly Excluded

- Multiplayer (documented for future)
- Native mobile apps
- Offline mode

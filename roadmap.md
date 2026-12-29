
# Coaching Manager — Development Roadmap

## Project Goals

- Simplify the weekly coaching submission process.
- Generate prefilled Jotform URLs.
- Track submitted and pending coachings.
- Integrate with Google Sheets.
- Reduce repetitive manual work.
- Keep business logic independent of external integrations.

## Technology Stack

- Language: TypeScript
- Package Manager: pnpm
- Frontend: React + Vite
- Styling: Tailwind CSS
- Testing: Vitest
- Integrations: Google Sheets, Jotform
- Version Control: Git + GitHub
- Optional Extension: WXT

---

## Phase 1 — Core Business Logic

### 1.0 — Project Setup

- [x] Initialize project
- [x] Configure TypeScript
- [x] Configure Vitest
- [x] Establish Git workflow
- [x] Define project structure

### 1.1 — Data Modeling

- [x] Associate model
- [x] Supervisor model
- [x] CoachingContent model
- [x] WeeklyCoaching model
- [x] Define model relationships

### 1.2 — Associate Management

- [x] Filter associates by supervisor
- [x] Find associates by email
- [x] Find associates with pending coachings
- [x] Implement unit tests

### 1.3 — Coaching Management

- [x] Define CoachingType
- [x] Implement getPendingCoachings
- [x] Implement getAssociatesByCoaching
- [x] Implement getWeeklyProgress counters
- [x] Create reusable test fixtures
- [x] Implement parameterized tests
- [x] Test empty collections
- [x] Test unequal coaching counts
- [x] Remove redundant tests
- [x] Address mutation test feedback
- [ ] Finalize weekly progress metrics
- [ ] Verify final tests and compilation
- [ ] Complete final review and merge

Design decisions:
- getCoachingContent deferred following YAGNI.
- Coaching selection logic will be extracted
  only when justified by actual usage.

### 1.4 — Form Preparation

- [ ] 1.4.1 — Form Data Modeling
- [ ] 1.4.2 — Form Configuration
- [ ] 1.4.3 — Form Preparation Service
- [ ] 1.4.4 — Jotform Field Mapping
- [ ] 1.4.5 — URL Generation
- [ ] 1.4.6 — Unit Testing
- [ ] 1.4.7 — Code Review and Merge

### 1.5 — Validation

- [ ] Validate associate data
- [ ] Validate supervisor data
- [ ] Validate coaching content
- [ ] Validate coaching dates
- [ ] Validate required form fields
- [ ] Validate generated URLs
- [ ] Handle excessive URL lengths
- [ ] Define validation error types
- [ ] Implement unit tests

### 1.6 — Queue Management

- [ ] Define CoachingJob model
- [ ] Generate jobs from pending coachings
- [ ] Filter jobs by supervisor
- [ ] Filter jobs by coaching type
- [ ] Define job statuses
- [ ] Track job progress
- [ ] Prevent duplicate jobs
- [ ] Handle manual submission confirmation
- [ ] Implement unit tests

### 1.7 — Core Testing and Review

- [ ] Review all core services
- [ ] Review test coverage
- [ ] Test edge cases
- [ ] Test data immutability
- [ ] Review naming conventions
- [ ] Review type safety
- [ ] Remove unused abstractions
- [ ] Complete core integration tests
- [ ] Final core code review

Milestone: Core Business Logic Complete

---

## Phase 2 — Jotform Integration

### 2.1 — Form Analysis

- [ ] Document required form fields
- [ ] Identify Jotform unique field names
- [ ] Identify static and dynamic fields
- [ ] Identify conditional fields
- [ ] Identify fields requiring manual interaction

### 2.2 — Prefill Integration

- [ ] Configure form base URL
- [ ] Verify field mapping
- [ ] Support nested field names
- [ ] Support dropdown values
- [ ] Support checkbox values
- [ ] Support multiline feedback
- [ ] Verify special character encoding

### 2.3 — Form Compatibility

- [ ] Test generated URLs against an approved form
- [ ] Verify prefilled values
- [ ] Verify conditional field behavior
- [ ] Document manual interaction requirements
- [ ] Handle missing or invalid field values

### 2.4 — Submission Workflow

- [ ] Open prefilled form
- [ ] Support manual form review
- [ ] Support manual form submission
- [ ] Support manual submission confirmation
- [ ] Prevent premature completion status

Milestone: Working Jotform URL Integration

---

## Phase 3 — Google Sheets Integration

### 3.1 — Spreadsheet Analysis

- [ ] Document spreadsheet structure
- [ ] Identify weekly sheets
- [ ] Identify associate columns
- [ ] Identify supervisor columns
- [ ] Identify coaching completion columns
- [ ] Identify weekly coaching content

### 3.2 — Manual Data Import

- [ ] Support CSV import
- [ ] Parse associate records
- [ ] Map spreadsheet rows to core models
- [ ] Parse coaching completion values
- [ ] Support manual coaching content input
- [ ] Handle invalid or missing rows
- [ ] Implement import tests

### 3.3 — Google Sheets API

Requires corporate authorization.

- [ ] Configure Google Cloud project
- [ ] Enable Google Sheets API
- [ ] Define minimum required permissions
- [ ] Implement spreadsheet reader
- [ ] Retrieve available weekly sheets
- [ ] Retrieve selected week
- [ ] Map API responses to core models

### 3.4 — Spreadsheet Synchronization

- [ ] Identify the correct associate row
- [ ] Identify the correct coaching column
- [ ] Refresh coaching completion status
- [ ] Prevent duplicate submissions
- [ ] Update coaching completion after confirmation
- [ ] Handle synchronization errors

### 3.5 — Integration Testing

- [ ] Mock Google Sheets responses
- [ ] Test spreadsheet parsing
- [ ] Test missing columns
- [ ] Test invalid rows
- [ ] Test read and write operations

Milestone: Weekly Coaching Data Integration

---

## Phase 4 — Authentication and Authorization

Required for direct Google Sheets integration.

### 4.1 — Google OAuth

- [ ] Evaluate corporate OAuth requirements
- [ ] Configure OAuth client
- [ ] Implement Google sign-in
- [ ] Request approved API scopes
- [ ] Handle authentication errors

### 4.2 — Session Management

- [ ] Manage access tokens securely
- [ ] Handle token expiration
- [ ] Implement sign-out
- [ ] Handle revoked permissions
- [ ] Review session security

### 4.3 — Authorization

- [ ] Identify authenticated supervisor
- [ ] Restrict unauthorized spreadsheet operations
- [ ] Filter relevant associates
- [ ] Review corporate access policies

Milestone: Authorized Google Sheets Access

---

## Phase 5 — Web Application Architecture

### 5.1 — Application Setup

- [ ] Initialize React + Vite application
- [ ] Configure Tailwind CSS
- [ ] Integrate existing core modules
- [ ] Configure environment variables
- [ ] Establish frontend directory structure
- [ ] Preserve reusable business logic

### 5.2 — Application State

- [ ] Manage selected week
- [ ] Manage selected supervisor
- [ ] Manage associate collections
- [ ] Manage coaching content
- [ ] Manage coaching queue
- [ ] Manage loading and error states

### 5.3 — Application Services

- [ ] Connect core services to frontend
- [ ] Connect Jotform integration
- [ ] Connect manual import integration
- [ ] Connect Google Sheets when authorized
- [ ] Separate UI from business logic

Milestone: Functional Web Application Architecture

---

## Phase 6 — User Interface

### 6.1 — Design System

- [ ] Define colors and typography
- [ ] Create reusable buttons
- [ ] Create input components
- [ ] Create status indicators
- [ ] Create feedback components
- [ ] Define responsive layouts

### 6.2 — Dashboard

- [ ] Display weekly progress
- [ ] Display total associates
- [ ] Display submitted coachings
- [ ] Display pending coachings
- [ ] Display progress by coaching type

### 6.3 — Weekly Setup

- [ ] Select or import weekly data
- [ ] Select supervisor
- [ ] Preview associates
- [ ] Enter Coaching 1 content
- [ ] Enter Coaching 2 content
- [ ] Configure coaching dates

### 6.4 — Associate Management

- [ ] Display associate list
- [ ] Search associates
- [ ] Filter by coaching status
- [ ] Filter by coaching type
- [ ] Display individual completion status

### 6.5 — Coaching Queue

- [ ] Display pending coaching jobs
- [ ] Generate prefilled URLs
- [ ] Open individual Jotform links
- [ ] Copy generated URLs
- [ ] Confirm completed submissions manually
- [ ] Display remaining jobs
- [ ] Synchronize confirmed submissions when authorized

### 6.6 — User Experience

- [ ] Loading states
- [ ] Empty states
- [ ] Error states
- [ ] Success notifications
- [ ] Confirmation dialogs
- [ ] Keyboard accessibility
- [ ] Responsive design

Milestone: Functional Web Application MVP

---

## Phase 7 — Testing and Security

### 7.1 — Application Testing

- [ ] Review unit tests
- [ ] Implement component tests
- [ ] Implement integration tests
- [ ] Implement end-to-end tests
- [ ] Test complete coaching workflow

### 7.2 — Error Handling

- [ ] Handle unavailable integrations
- [ ] Handle authentication failures
- [ ] Handle invalid spreadsheet data
- [ ] Handle malformed form URLs
- [ ] Handle failed synchronization
- [ ] Handle duplicate submission attempts

### 7.3 — Security and Privacy

- [ ] Review corporate data handling
- [ ] Review URL exposure risks
- [ ] Prevent sensitive logging
- [ ] Prevent credential exposure
- [ ] Review OAuth permissions
- [ ] Review dependency security
- [ ] Avoid storing unnecessary employee data
- [ ] Use synthetic data in the public repository

### 7.4 — Performance

- [ ] Review unnecessary computations
- [ ] Review application bundle size
- [ ] Optimize associate filtering
- [ ] Optimize coaching queue rendering
- [ ] Review application responsiveness

Milestone: Production Readiness

---

## Phase 8 — Deployment and Distribution

### 8.1 — Deployment

- [ ] Select approved hosting platform
- [ ] Configure production build
- [ ] Configure production environment
- [ ] Configure CI/CD
- [ ] Configure HTTPS

### 8.2 — Documentation

- [ ] Update README
- [ ] Document architecture
- [ ] Document local development
- [ ] Document application usage
- [ ] Document known limitations
- [ ] Document privacy considerations

### 8.3 — Corporate Approval

- [ ] Present application to IT
- [ ] Review data handling requirements
- [ ] Review integration permissions
- [ ] Obtain required authorization
- [ ] Conduct approved pilot testing
- [ ] Collect user feedback

### 8.4 — Release

- [ ] Resolve pilot feedback
- [ ] Verify production readiness
- [ ] Create release v1.0.0
- [ ] Publish changelog

Milestone: Coaching Manager v1.0

---

## Phase 9 — Optional Browser Extension

This phase is outside the initial MVP.
Implementation requires corporate IT approval.

### 9.1 — Extension Architecture

- [ ] Review existing WXT setup
- [ ] Configure Manifest V3
- [ ] Reuse existing core modules
- [ ] Reuse existing integration modules

### 9.2 — Jotform DOM Automation

- [ ] Identify supported form elements
- [ ] Implement content scripts
- [ ] Handle conditional checkboxes
- [ ] Handle fields requiring manual interaction
- [ ] Detect successful submissions

### 9.3 — Extension Interface

- [ ] Implement side panel
- [ ] Display coaching queue
- [ ] Connect application state
- [ ] Implement extension messaging

### 9.4 — Extension Distribution

- [ ] Review browser permissions
- [ ] Complete security review
- [ ] Obtain corporate approval
- [ ] Configure approved distribution

Milestone: Optional Coaching Automation

---

## Project Constraints

- No automatic submission in the web MVP.
- Never mark a coaching as submitted before confirmation.
- Individual feedback is outside the initial scope.
- No real employee data in the public repository.
- No corporate credentials in source control.
- External integrations require corporate authorization.
- Browser extension approval must not block the web MVP.
- Keep the core independent of external platforms.
- Prefer simplicity over premature abstraction.

## Development Principles

- KISS
- YAGNI
- DRY
- Separation of Concerns
- Explicit responsibilities
- Type safety
- Test behaviors, not implementation details
- Avoid unintended data mutation

## Git Workflow

- main: Stable production releases
- develop: Development integration
- feature/*: New functionalities
- fix/*: Bug fixes
- Pull requests target develop
- Squash and merge completed features
- Conventional Commits

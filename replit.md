# Overview

CrownOpportunities is a UK-focused job board application built with React and Express. The platform connects job seekers with employers across Britain, featuring job listings, company reviews, and administrative capabilities. It provides a comprehensive job search experience with filtering, featured listings, user feedback, and contact management.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React with TypeScript using Vite as the build tool
- **Routing**: Wouter for client-side routing with pages for home, jobs, job details, reviews, contact, and admin
- **State Management**: TanStack Query (React Query) for server state management and API data fetching
- **UI Components**: Radix UI primitives with shadcn/ui component library for consistent design
- **Styling**: Tailwind CSS with custom UK-themed color palette and responsive design
- **Form Handling**: React Hook Form with Zod validation for type-safe form management

## Backend Architecture
- **Framework**: Express.js with TypeScript running on Node.js
- **API Design**: RESTful API endpoints for jobs, reviews, messages, and authentication
- **Data Storage**: In-memory storage implementation with interface for future database integration
- **File Structure**: Modular separation with routes, storage abstraction, and Vite integration
- **Development**: Hot module replacement and development server integration with Vite middleware

## Data Layer
- **ORM**: Drizzle ORM configured for PostgreSQL with schema definitions
- **Database**: PostgreSQL (configured but using in-memory storage for now)
- **Schema**: Structured tables for jobs, reviews, messages, and users with proper relationships
- **Validation**: Zod schemas for runtime type checking and API validation

## Authentication & Authorization
- **Admin Authentication**: Token-based authentication for administrative functions
- **Session Management**: Express sessions with PostgreSQL session store (connect-pg-simple)
- **Security**: Environment-based configuration for sensitive credentials

## Shared Code Architecture
- **Schema Sharing**: Common TypeScript types and Zod schemas shared between client and server
- **Type Safety**: End-to-end type safety from database to frontend components
- **Path Aliases**: Configured aliases for clean imports (@/, @shared/, @assets/)

# External Dependencies

## Core Framework Dependencies
- **React Ecosystem**: React 18 with TypeScript, Vite, and Wouter for routing
- **Backend**: Express.js with TypeScript compilation via tsx
- **Database**: Neon Database serverless PostgreSQL with Drizzle ORM

## UI and Styling
- **Component Library**: Radix UI primitives for accessible, unstyled components
- **CSS Framework**: Tailwind CSS with PostCSS for utility-first styling
- **Design System**: shadcn/ui components built on Radix UI primitives

## Data Management
- **API Client**: TanStack Query for server state management and caching
- **Form Management**: React Hook Form with Hookform Resolvers for Zod integration
- **Validation**: Zod for schema validation and type inference

## Development Tools
- **Build Tool**: Vite with React plugin and runtime error overlay
- **Type Checking**: TypeScript with strict configuration
- **Email Service**: Nodemailer for contact form and notification emails
- **Session Storage**: connect-pg-simple for PostgreSQL session management

## Utility Libraries
- **Date Handling**: date-fns for date manipulation and formatting
- **Styling Utilities**: clsx and tailwind-merge via cn utility function
- **Icons**: Lucide React for consistent iconography
- **UI Enhancements**: Command palette (cmdk) and class variance authority for component variants
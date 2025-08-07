# replit.md

## Overview

This is a full-stack analytics dashboard application built with React and Express. The application provides a multi-language analytics interface displaying key metrics like user statistics, revenue data, conversion rates, and traffic sources through interactive charts and visualizations. The project demonstrates modern web development practices with a clean separation between frontend and backend concerns.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React with TypeScript for type safety and component-based development
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: React Context API for language/internationalization state, TanStack Query for server state management
- **UI Framework**: shadcn/ui components built on Radix UI primitives with Tailwind CSS for styling
- **Build Tool**: Vite for fast development and optimized production builds
- **Charts**: Recharts library for data visualizations (line charts, pie charts, bar charts)

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules
- **Development**: tsx for TypeScript execution in development
- **Production Build**: esbuild for fast bundling
- **Storage Interface**: Abstracted storage layer with in-memory implementation (MemStorage class)
- **API Design**: RESTful API structure with /api prefix routing

### Data Layer
- **ORM**: Drizzle ORM for type-safe database operations
- **Database**: PostgreSQL configured with Neon serverless driver
- **Schema Management**: Shared schema definitions between frontend and backend
- **Migrations**: Drizzle Kit for database migrations and schema management
- **Validation**: Zod schemas integrated with Drizzle for runtime type validation

### Development Features
- **Hot Module Replacement**: Vite HMR for instant development feedback
- **Error Handling**: Runtime error overlay for development debugging
- **Type Safety**: End-to-end TypeScript with strict compilation settings
- **Code Organization**: Monorepo structure with shared types and utilities

### UI/UX Design
- **Design System**: Consistent component library with CSS custom properties
- **Responsive Design**: Mobile-first approach with Tailwind CSS breakpoints
- **Accessibility**: Radix UI primitives ensure ARIA compliance and keyboard navigation
- **Internationalization**: Multi-language support (English, Spanish, French) with React Context
- **Theme System**: CSS variables for consistent color schemes and typography

## External Dependencies

### Database & ORM
- **@neondatabase/serverless**: Serverless PostgreSQL driver for Neon database
- **drizzle-orm**: Type-safe ORM with PostgreSQL dialect
- **drizzle-kit**: CLI tool for database migrations and schema management

### UI & Styling
- **@radix-ui/***: Comprehensive set of accessible UI primitives (dialogs, dropdowns, forms, etc.)
- **tailwindcss**: Utility-first CSS framework for responsive design
- **class-variance-authority**: Utility for creating type-safe component variants
- **clsx**: Conditional className utility for dynamic styling

### Data Visualization
- **recharts**: React charting library built on D3 for analytics visualizations
- **embla-carousel-react**: Touch-friendly carousel component for mobile interfaces

### Development Tools
- **@tanstack/react-query**: Server state management with caching and synchronization
- **react-hook-form**: Performant form library with validation support
- **@hookform/resolvers**: Form validation resolvers for schema integration
- **wouter**: Lightweight routing library for single-page applications

### Build & Development
- **vite**: Fast build tool with HMR and optimized bundling
- **@vitejs/plugin-react**: React support for Vite development
- **esbuild**: Fast JavaScript bundler for production builds
- **tsx**: TypeScript execution for Node.js development

### Session Management
- **connect-pg-simple**: PostgreSQL session store for Express sessions
- **express-session**: Session middleware for user state management

### Utilities
- **date-fns**: Date manipulation and formatting utilities
- **nanoid**: URL-safe unique string ID generator
- **cmdk**: Command palette component for enhanced UX
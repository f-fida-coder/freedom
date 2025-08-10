# Overview

FreedomSlots is a premium online casino and sports betting platform built as a full-stack web application. The platform features a React-based frontend with a sleek, dark-themed UI design enhanced with premium animations and gold accents, offering users access to various casino games, live casino experiences, and sports betting options. The application includes Replit authentication, language selection, payment gateway display, and premium visual effects. The application is structured as a monorepo with shared components and follows a component-driven architecture using shadcn/ui components and Tailwind CSS for styling.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter for client-side routing
- **Styling**: Tailwind CSS with custom CSS variables for theming
- **UI Components**: shadcn/ui component library built on Radix UI primitives
- **State Management**: TanStack React Query for server state management
- **Build Tool**: Vite for development and production builds

## Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules
- **Development**: tsx for TypeScript execution in development
- **Production**: esbuild for server-side bundling
- **Storage Interface**: Abstracted storage layer with in-memory implementation (MemStorage)

## Data Layer
- **ORM**: Drizzle ORM for type-safe database interactions
- **Database**: PostgreSQL (configured via Neon serverless driver)
- **Schema Management**: Shared schema definitions in `/shared` directory
- **Migrations**: Drizzle Kit for database migrations
- **Validation**: Zod for runtime schema validation
- **Authentication**: Replit authentication with PostgreSQL session storage
- **User Management**: Database-based user storage with profile management

## UI Design System
- **Theme**: Dark-themed casino aesthetic with orange, blue, and purple accent colors
- **Typography**: Inter font family
- **Component Variants**: Class Variance Authority for component styling variants
- **Responsive Design**: Mobile-first approach with responsive grid layouts
- **Icons**: Font Awesome for icons, Lucide React for UI icons

## Development Environment
- **Monorepo Structure**: Client, server, and shared code in dedicated directories
- **Hot Reload**: Vite HMR for frontend, tsx watch mode for backend
- **Path Aliases**: TypeScript path mapping for clean imports
- **Linting**: TypeScript strict mode enabled

# External Dependencies

## Database Services
- **Neon Database**: Serverless PostgreSQL database hosting
- **Connection**: PostgreSQL connection via `@neondatabase/serverless`

## UI Framework Dependencies
- **Radix UI**: Comprehensive set of accessible UI primitives
- **Tailwind CSS**: Utility-first CSS framework
- **shadcn/ui**: Pre-built component system

## Development Tools
- **Replit Integration**: Cartographer plugin and runtime error modal for development
- **Build Tools**: Vite, esbuild, PostCSS, Autoprefixer
- **Type Safety**: TypeScript, Drizzle Zod integration

## Asset Management
- **Game Assets**: External CDN (luckmedia.link) for game thumbnails
- **Category Icons**: External CDN (d1gajbvbwl5zrx.cloudfront.net) for category images
- **Fonts**: Google Fonts CDN for typography

## Session Management
- **PostgreSQL Sessions**: `connect-pg-simple` for session storage
- **Authentication**: Prepared for user authentication (schema includes users table)
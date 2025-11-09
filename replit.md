# FKK Club Sharks Website

## Overview

This is a pixel-perfect clone of the FKK-Sharks.de website, built as a premium adult entertainment venue showcase. The application is a full-stack web application featuring a dark luxury aesthetic with a focus on elegant design, smooth animations, and comprehensive information presentation about the club's amenities, pricing, and services.

The project implements a multi-page React application with client-side routing, form handling, image galleries with lightbox functionality, and GDPR-compliant features including age verification and cookie consent.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Technology Stack:**
- **Framework:** React 18 with TypeScript
- **Build Tool:** Vite for fast development and optimized production builds
- **Routing:** Wouter for lightweight client-side routing
- **Styling:** Tailwind CSS with custom design system based on shadcn/ui components
- **Animations:** Framer Motion for smooth page transitions and scroll-based animations
- **State Management:** TanStack Query (React Query) for server state management
- **Form Handling:** React Hook Form with Zod validation

**Design System:**
- Custom color palette with dark theme (#0a0a0a background, #b1976b gold accents)
- Typography using "Playfair Display" for headings and "Open Sans" for body text
- Component library built on Radix UI primitives with extensive customization
- Responsive grid layouts with mobile-first approach

**Key Pages:**
1. Home - Hero section with club introduction and feature highlights
2. Preise (Pricing) - Pricing tables with weekday/weekend differentiation
3. Club Infos - Detailed information about wellness, bar, restaurant, and VIP areas
4. Galerie (Gallery) - Responsive image grid with lightbox modal
5. News - Blog-style announcements section
6. Kontakt (Contact) - Contact form with validation and location information
7. Impressum & Datenschutz - Legal pages

**Custom Components:**
- AgeVerificationModal - GDPR-compliant age gate stored in localStorage
- CookieBanner - Cookie consent banner with localStorage persistence
- Hero - Full-width hero sections with parallax effects
- GalleryGrid - Masonry-style responsive image grid
- LightboxModal - Keyboard-navigable image viewer
- PricingTable - Pricing cards with feature lists
- ContactForm - Validated contact form using Zod schemas
- Navbar - Sticky navigation with scroll-triggered styling
- Footer - Multi-column footer with contact information

### Backend Architecture

**Server Framework:** Express.js with TypeScript

**Server Structure:**
- Minimal API surface - routes are prepared but not yet implemented
- Custom middleware for request logging and JSON parsing
- Vite integration in development mode for HMR (Hot Module Replacement)
- Static file serving in production mode

**Storage Layer:**
- In-memory storage implementation (`MemStorage`) as default
- Interface-based storage design (`IStorage`) for easy database integration
- Currently implements basic user CRUD operations
- Designed to be swapped with PostgreSQL implementation

### Data Storage Solutions

**Database Setup:**
- Drizzle ORM configured for PostgreSQL
- Schema defines users table with UUID primary keys
- Zod schemas for type-safe validation
- Migration support via Drizzle Kit

**Current Schema:**
```typescript
users table:
  - id (varchar, UUID primary key)
  - username (text, unique, not null)
  - password (text, not null)
```

**Storage Interface:**
The application uses an abstraction layer allowing easy switching between in-memory and database storage:
- `IStorage` interface defines CRUD methods
- `MemStorage` class provides in-memory implementation
- Ready for PostgreSQL implementation via Neon serverless driver

### Authentication & Authorization

**Current State:** No authentication implemented yet

**Prepared Infrastructure:**
- User schema exists with username/password fields
- Storage interface includes user lookup methods
- Express session middleware configured (connect-pg-simple)

**Age Verification:**
- Client-side age gate using localStorage
- Modal blocks access until user confirms 18+ age
- Not a secure authentication mechanism, purely for compliance UX

### Build & Deployment

**Development:**
- `npm run dev` - Runs Vite dev server with Express backend
- Hot module replacement for instant feedback
- TypeScript checking without emitting files

**Production:**
- `npm run build` - Builds both client and server
- Client: Vite bundles to `dist/public`
- Server: esbuild bundles to `dist/index.js`
- `npm start` - Runs production server

**Type Safety:**
- Shared types between client and server in `/shared` directory
- Path aliases configured for clean imports (@/, @shared/, @assets/)
- Strict TypeScript configuration

## External Dependencies

### UI Component Libraries
- **Radix UI:** Comprehensive set of unstyled, accessible components (accordion, dialog, dropdown, select, etc.)
- **shadcn/ui:** Pre-styled component system built on Radix UI and Tailwind CSS
- **Lucide React:** Icon library for consistent iconography

### Database & ORM
- **@neondatabase/serverless:** Neon PostgreSQL serverless driver
- **Drizzle ORM:** Type-safe SQL ORM with PostgreSQL dialect
- **drizzle-zod:** Integration between Drizzle and Zod for schema validation

### Form & Validation
- **React Hook Form:** Performance-focused form state management
- **Zod:** TypeScript-first schema validation
- **@hookform/resolvers:** Integrates Zod with React Hook Form

### Animation & Interaction
- **Framer Motion:** Production-ready animation library for React
- **embla-carousel-react:** Lightweight carousel component
- **vaul:** Drawer/bottom sheet component

### Utility Libraries
- **clsx & tailwind-merge:** Utility for conditional className composition
- **class-variance-authority:** Component variant management
- **date-fns:** Modern date utility library
- **nanoid:** Secure unique ID generation

### Development Tools
- **Vite:** Next-generation frontend tooling
- **@vitejs/plugin-react:** React integration for Vite
- **TypeScript:** Static type checking
- **Tailwind CSS:** Utility-first CSS framework
- **PostCSS & Autoprefixer:** CSS processing

### Replit-Specific Plugins
- **@replit/vite-plugin-runtime-error-modal:** Error overlay for development
- **@replit/vite-plugin-cartographer:** Development tooling integration
- **@replit/vite-plugin-dev-banner:** Development environment indicator

### Fonts
- **Google Fonts:** Playfair Display (serif) and Open Sans (sans-serif)
- Loaded via CDN in index.html for performance

### Images
- Static images stored in `/attached_assets/generated_images/`
- Imported as ES modules via Vite asset handling
- Used for hero backgrounds, gallery, and feature sections
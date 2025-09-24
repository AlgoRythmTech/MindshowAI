# Diffuer A.I.R - Agentic Intelligence for Reality

## Overview

Diffuer A.I.R is a revolutionary AI-powered startup platform that transforms ideas into reality through an orchestrated ecosystem of specialized AI agents. The system acts as a complete "AI workforce" that handles every aspect of the startup lifecycle - from idea validation and market research to code generation, marketing campaigns, and investor outreach. Built as a full-stack web application, it features real-time collaboration between 8 specialized AI agents with visible thinking processes, allowing users to watch their startup concepts evolve from initial pitch to functional MVP.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript running on Vite for fast development and hot reloading
- **UI Library**: Shadcn/ui components built on Radix UI primitives for accessible, modern interfaces
- **Styling**: Tailwind CSS with custom design system featuring dark theme and gradient animations
- **State Management**: TanStack Query for server state management and caching
- **Routing**: Wouter for lightweight client-side routing
- **Real-time Communication**: WebSocket integration for live agent collaboration updates

### Backend Architecture
- **Runtime**: Node.js with Express server using ES modules
- **Database**: PostgreSQL with Drizzle ORM for type-safe database operations
- **Database Provider**: Neon serverless PostgreSQL for scalable cloud database
- **Authentication**: OpenID Connect (OIDC) with Replit integration using Passport.js
- **Session Management**: Express sessions with PostgreSQL session store
- **AI Integration**: Google Gemini API for all AI agent capabilities with structured JSON responses

### Agent System Architecture
- **Orchestrator Agent**: Central coordinator that analyzes requests and delegates to specialized agents
- **Strategy Agent**: Business model analysis, go-to-market strategies, and product roadmaps
- **Research Agent**: Market intelligence, competitor analysis, and trend identification
- **Tech Lead Agent**: System architecture design, code generation, and technical specifications
- **Marketing Agent**: Campaign creation, copywriting, and growth strategies
- **Sales Agent**: Lead generation, outreach email crafting, and pipeline management
- **Finance Agent**: Financial modeling, cost analysis, and revenue forecasting
- **Legal Agent**: Compliance assessment, contract review, and risk analysis

### Data Architecture
- **Users Table**: Authentication and profile management
- **Ideas Table**: User-submitted startup concepts with processing status
- **Agent Activities Table**: Comprehensive logging of all agent actions and results
- **Chat Messages Table**: Real-time conversation history between users and agents
- **MVPs Table**: Generated code and technical specifications
- **Sessions Table**: Secure session management for authenticated users

### Real-time Features
- **WebSocket Server**: Live updates during agent processing with thinking steps visible
- **Activity Streaming**: Real-time display of agent collaboration and task completion
- **Progressive Enhancement**: Graceful fallback for users without WebSocket support

### Security & Performance
- **Authentication Flow**: Secure OIDC integration with session-based auth
- **Rate Limiting**: Built-in protection against API abuse
- **Error Handling**: Comprehensive error boundaries and user-friendly error messages
- **Code Splitting**: Optimized bundle loading with Vite's native code splitting

## External Dependencies

### Core AI Services
- **Google Gemini API**: Primary AI engine powering all 8 specialized agents with structured response format
- **Gemini 2.5 Flash Model**: High-performance model for real-time agent responses and code generation

### Database & Infrastructure
- **Neon Database**: Serverless PostgreSQL with connection pooling and automatic scaling
- **Drizzle Kit**: Database schema management and migrations

### Communication Services
- **SendGrid**: Email delivery service for automated outreach and investor communications
- **WebSocket Protocol**: Real-time bidirectional communication for live agent updates

### Authentication & Session Management
- **Replit OIDC**: Integrated authentication with Replit's identity provider
- **Connect-PG-Simple**: PostgreSQL-backed session storage for scalability

### Development & Deployment
- **Replit Platform**: Integrated development and deployment environment
- **Vite Development Server**: Hot module replacement and development tooling
- **ESBuild**: Production bundling and optimization
- **TypeScript**: Full-stack type safety and developer experience

### Frontend Libraries
- **Radix UI**: Accessibility-first component primitives
- **Tailwind CSS**: Utility-first styling with custom design tokens
- **React Hook Form**: Form validation and submission handling
- **Date-fns**: Date manipulation and formatting utilities
- **Lucide Icons**: Modern icon system for consistent UI

The system is designed to be completely self-contained while leveraging external services for core functionality like AI processing, email delivery, and database hosting. All agent interactions are logged and visible to users, creating transparency in the AI decision-making process.
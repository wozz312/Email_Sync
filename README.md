# Email Sync - Intelligent Meeting Scheduler

An intelligent meeting scheduling application that syncs with Outlook, Google Calendar, and other calendar providers to find optimal meeting times across multiple participants while maintaining privacy and security.

## Features

- **Multi-Calendar Integration**: Sync with Outlook, Google Calendar, and other providers
- **Smart Scheduling**: AI-powered time slot recommendations based on participant availability
- **Meeting Importance Flagging**: Intelligent prioritization of meetings based on participant roles and context
- **Intranet Scheduling**: Internal meeting coordination within your organization
- **Cross-Company Meetings**: Secure external meeting scheduling with privacy-protected calendar data
- **Privacy-First**: Backend-managed calendar visibility with strict access controls

## Architecture

- **Frontend**: React/TypeScript for the user interface
- **Backend**: Node.js/Express or Python/FastAPI for API and calendar integration
- **Calendar APIs**: Microsoft Graph API, Google Calendar API
- **Database**: PostgreSQL for user data and meeting preferences
- **Authentication**: OAuth2 for calendar provider authentication

## Getting Started

### Prerequisites

- Node.js 18+
- Python 3.10+
- PostgreSQL 14+

### Installation

```bash
# Install dependencies
npm install
pip install -r requirements.txt

# Set up environment variables
cp .env.example .env

# Run migrations
npm run db:migrate

# Start the development server
npm run dev
```

## Development

```bash
# Frontend development
npm run dev:frontend

# Backend development
npm run dev:backend

# Run tests
npm test
```

## License

MIT

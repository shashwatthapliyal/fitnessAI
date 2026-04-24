# AI Fitness Trainer Backend

A production-ready Node.js backend for the AI Fitness Trainer application.

## Features

- User authentication and authorization
- Diet and workout management
- AI-powered recommendations
- Rate limiting and security
- Comprehensive logging
- Graceful shutdown
- PM2 process management

## Prerequisites

- Node.js 16+
- MongoDB
- Redis

## Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Copy environment file:
   ```bash
   cp .env.example .env
   ```

4. Update `.env` with your configuration

5. Start MongoDB and Redis services

## Environment Variables

See `.env.example` for required environment variables.

## Running the Application

### Development
```bash
npm run dev
```

### Production
```bash
npm run pm2:start
```

### Testing
```bash
npm test
```

## API Documentation

Health check: `GET /health`

API endpoints are available under `/api/*`

## Deployment

The application is configured for PM2 clustering in production.

## Security

- Helmet for security headers
- Rate limiting with Redis
- Input validation and sanitization
- JWT authentication
- Password hashing with bcrypt

## Logging

Logs are stored in the `logs/` directory:
- `error.log`: Error logs
- `combined.log`: All logs
- Console output in development

## Monitoring

- Health check endpoint at `/health`
- PM2 monitoring for production
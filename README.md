# Node.js Health Check Services

A multi-service Node.js application using Docker Compose with exact dependency versions.

## Prerequisites

- Node.js 18 or higher
- Docker and Docker Compose
- npm version 6 or higher

## Installation

1. Clone the repository
```bash
git clone <your-repository-url>
cd <repository-name>
```

2. Create .npmrc file for exact versions
```bash
echo "save-exact=true" > .npmrc
```

3. Install dependencies with exact versions
```bash
# Remove existing dependencies (if any)
rm -rf node_modules package-lock.json

# Install dependencies with exact versions
npm install --save-exact
```

## Dependencies

The project uses these exact versions:

```json
"dependencies": {
  "express": "5.1.0",
  "cors": "2.8.5",
  "dotenv": "16.3.1",
  "helmet": "7.0.0",
  "mongoose": "7.4.3",
  "morgan": "1.10.0"
}
```

## Docker Setup

1. Build and run with Docker Compose:
```bash
docker-compose up --build -d
```

2. Access the services:
- Service 1: http://localhost:3002/health
- Service 2: http://localhost:3001/health

## Development

For development with exact versions:

1. Install dependencies:
```bash
npm install --save-exact
```

2. Run in development mode:
```bash
npm run dev
```

## Maintaining Exact Versions

When adding new dependencies:
```bash
npm install --save-exact package-name
```

For dev dependencies:
```bash
npm install --save-exact --save-dev package-name
```

## Docker Images

Pull the Docker images:
```bash
docker pull 00089/node-service1:latest
docker pull 00089/node-service2:latest
```

## Environment Variables

Create a `.env` file:
```env
PORT=3000
```

## Scripts

```json
"scripts": {
  "start": "node server.js",
  "dev": "nodemon server.js"
}
```

## Project Structure
```
.
├── docker-compose.yml
├── Dockerfile
├── package.json
├── server.js
└── service2/
    ├── Dockerfile
    ├── package.json
    └── server.js
```

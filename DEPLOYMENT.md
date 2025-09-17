# Deployment Guide

## Quick Start

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Build the Project**
   ```bash
   npm run build
   ```

3. **Run Tests**
   ```bash
   npm test
   ```

4. **Start the Server**
   ```bash
   # Production
   npm start

   # Development
   npm run dev
   ```

## API Endpoints

- **Health Check**: `GET /health`
- **Generate Template**: `POST /api/v1/template`

## Environment Variables

Create a `.env` file based on `.env.example`:
```
PORT=3000
NODE_ENV=production
```

## Testing

All test scenarios from the requirements have been implemented:
- ✅ Single primitive input (Fibonacci)
- ✅ Multiple mixed inputs (MergeKLists)
- ✅ Custom object & multiple returns (LowestCommonAncestor)
- ✅ Graph input (DetectCycle)

## Supported Languages

- Java 17
- Python 3.12
- C++20
- JavaScript (Node 20)

## Production Deployment

1. Set `NODE_ENV=production` in environment
2. Build the project: `npm run build`
3. Run from dist folder: `node dist/index.js`

## Docker Support (Optional)

Create a Dockerfile:
```dockerfile
FROM node:20-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY dist ./dist
EXPOSE 3000
CMD ["node", "dist/index.js"]
```
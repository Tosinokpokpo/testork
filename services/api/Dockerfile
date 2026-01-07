# Build stage
FROM node:18-alpine AS builder

WORKDIR /app

COPY package*.json ./
COPY services/api/package*.json ./services/api/

RUN npm install --workspace=@genial/api

COPY services/api ./services/api

RUN npm run build --workspace=@genial/api

# Production stage
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
COPY services/api/package*.json ./services/api/
COPY prisma ./prisma

RUN npm install --omit=dev --workspace=@genial/api

COPY --from=builder /app/services/api/dist ./services/api/dist

EXPOSE 3001

CMD ["npm", "run", "start", "--workspace=@genial/api"]

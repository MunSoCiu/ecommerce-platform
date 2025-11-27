# ==========================
# Stage 1: Build NestJS App
# ==========================
FROM node:20-alpine AS builder

WORKDIR /app

COPY package*.json ./
RUN npm install --legacy-peer-deps


COPY . .

RUN npm run build

# ==========================
# Stage 2: Production Image
# ==========================
FROM node:20-alpine AS production

WORKDIR /app

COPY package*.json ./
RUN npm install --only=production --legacy-peer-deps


COPY --from=builder /app/dist ./dist

ENV NODE_ENV=development
ENV PORT=5000

EXPOSE 5000

CMD ["node", "dist/main.js"]

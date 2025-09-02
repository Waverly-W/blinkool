FROM node:20-alpine AS base
WORKDIR /app

# Install deps
COPY package.json package-lock.json* pnpm-lock.yaml* yarn.lock* ./
RUN npm i --silent || true

# Build API
COPY . .
RUN npm run build

EXPOSE 8080
CMD ["npm","start"]


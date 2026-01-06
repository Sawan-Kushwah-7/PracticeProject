# Multi-stage Dockerfile for building and running Next.js (app dir)
FROM node:20 AS builder
WORKDIR /app

# copy package manifests and install deps
COPY package.json package-lock.json* ./
RUN npm ci || npm install

# copy source and build
COPY . .
RUN npm run build

FROM node:20 AS runner
WORKDIR /app
ENV NODE_ENV=production
ENV PORT=3000

# copy only necessary files from builder
COPY --from=builder /app/package.json ./
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/public ./public
COPY --from=builder /app/node_modules ./node_modules

EXPOSE 3000
CMD ["npm", "start"]

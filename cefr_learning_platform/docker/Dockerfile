# CEFR Learning Platform - Production Deployment
FROM node:18-alpine AS builder

# Set working directory
WORKDIR /app

# Install dependencies
RUN npm ci --only

# Copy package files
COPY package*.json ./
COPY package-lock.json ./
COPY .env.example .env

# Build the application
RUN npm run build

# Copy built files to nginx
COPY --from=builder /app/build /usr/share/nginx/html

# Copy nginx configuration
COPY nginx.conf /etc/nginx/nginx.conf

# Expose port
EXPOSE 8000

# Health check
# HEALTH_CHECK /health

# Start nginx
CMD ["nginx", "-g", "daemon off"]

# Use Node.js LTS version
FROM node:20-alpine

# Set working directory
WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm ci --only=production

# Copy application files
COPY server.js ./
COPY mail.eml ./

# Expose port (Railway will set PORT env variable)
EXPOSE 3000

# Start the server
CMD ["node", "server.js"]

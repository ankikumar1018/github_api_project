# Use official Node.js LTS image
FROM node:18-alpine

# Set working directory
WORKDIR /app

# Copy package.json and package-lock.json (if available)
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy the rest of the app source
COPY . .

# Build the React app for production
RUN npm run build

# Use a lightweight web server to serve the build (serve)
RUN npm install -g serve

# Expose port 3000 (default React port)
EXPOSE 3000

# Start the server to serve the build folder
CMD ["serve", "-s", "build", "-l", "3000"]

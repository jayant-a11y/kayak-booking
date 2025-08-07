# Use Node.js base image
FROM node:18.14.1-bullseye-slim

# Set working directory
WORKDIR /app

# Copy package.json and package-lock.json
COPY package*.json ./

# Install dependencies
RUN npm install --force

# Copy the rest of the application code
COPY . .

# Expose the app's development port
EXPOSE 3400

# Run the React development server
CMD ["npm", "start"]
###-------- Build stage --------
FROM node:20-alpine AS build-stage

WORKDIR /app

COPY package*.json ./
COPY tsconfig*.json ./
COPY vite.config.* ./
COPY .npmrc .npmrc

##Install dependencies 
RUN npm install --legacy-peer-deps && npm install --save env-cmd --legacy-peer-deps

COPY . .

##Build the app
RUN npm run build

#-------- Production stage --------
FROM node:20-alpine AS production-stage

WORKDIR /app

##Install serve globally
RUN npm install -g serve

# Copy built files
COPY --from=build-stage /app/dist ./dist

# Expose port
EXPOSE 4119

#Run the app
CMD ["serve", "-l", "4119", "-s", "dist"]

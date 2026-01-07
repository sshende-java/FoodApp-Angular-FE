# Stage 1: Build the Angular app
FROM node:16 as build
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build
#The build output (artifacts) is generated at: /app/dist/food-delivery-app by "npm run build"


# Stage 2: Serve the app with Nginx
FROM nginx:alpine
#Copy from /app/dist/food-delivery-app to ->    /usr/share/nginx/html folder
COPY --from=build /app/dist/food-delivery-app /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
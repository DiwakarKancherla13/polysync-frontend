# Stage 1: Build
FROM node:22-alpine AS build
WORKDIR /app
COPY package.json package-lock.json* ./
RUN npm ci
COPY . .
RUN npm run build

# Stage 2: Serve with nginx
FROM nginx:stable-alpine
COPY --from=build /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/templates/default.conf.template
ENV BACKEND_URL=http://host.docker.internal:8001
ENV NGINX_ENVSUBST_FILTER=BACKEND_URL
EXPOSE 8132
CMD ["nginx", "-g", "daemon off;"]

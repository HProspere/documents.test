FROM node:20.19 AS base
WORKDIR /app
COPY ["./package*.json", "./"]
RUN npm ci

FROM base AS build
WORKDIR /app

COPY ["./config", "./config"]
COPY ["./src", "./src"]
COPY ["./.env.production", "./"]
COPY ["./index.html", "./"]
COPY ["./tsconfig*.json", "./"]
COPY ["vite.config.*", "./"]

RUN npm run prod

FROM nginx:alpine

COPY config/nginx.conf /etc/nginx/nginx.conf
COPY --from=build /app/dist /usr/share/nginx/html

ENV NODE_ENV=production
EXPOSE 8080

CMD ["nginx", "-g", "daemon off;"]

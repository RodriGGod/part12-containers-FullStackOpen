# Etapa de build
FROM node:20 AS build
WORKDIR /usr/src/app

COPY package*.json ./
RUN npm ci

COPY . .

# Pasamos el backend URL en build-time (llega como ARG)
ARG VITE_BACKEND_URL=/api
ENV VITE_BACKEND_URL=${VITE_BACKEND_URL}

RUN npm run build

# Etapa final, servir estáticos con nginx
FROM nginx:1.25-alpine
COPY --from=build /usr/src/app/dist /usr/share/nginx/html
# (Opcional) no tocamos nginx.conf aquí; lo gestiona el reverse proxy padre
EXPOSE 80

# Etapa 1: build con Node
FROM node:20-alpine AS build-stage
WORKDIR /usr/src/app

# Solo package* primero para cachear la instalación
COPY package*.json ./
RUN npm ci

# Copia el resto del código
COPY . .

# Recibe la URL y la expone como variable de entorno para el build
ARG VITE_BACKEND_URL
ENV VITE_BACKEND_URL=${VITE_BACKEND_URL}

# Compila a /dist
RUN npm run build

# Etapa 2: runtime mínimo con Nginx sirviendo estáticos
FROM nginx:1.25-alpine
#SPA routing 
COPY nginx.conf /etc/nginx/conf.d/default.conf

COPY --from=build-stage /usr/src/app/dist /usr/share/nginx/html

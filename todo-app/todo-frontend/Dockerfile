# ====== Etapa de tests ======
FROM node:20 AS test
WORKDIR /usr/src/app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
# Ejecuta tests; si fallan, el build falla
RUN npm test

# ====== Etapa de build ======
FROM node:20 AS build-stage
WORKDIR /usr/src/app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
# Si usas VITE_BACKEND_URL en build, defínela ANTES del build:
# ARG VITE_BACKEND_URL
# ENV VITE_BACKEND_URL=${VITE_BACKEND_URL}
RUN npm run build

# ====== Etapa final: Nginx sirviendo estáticos ======
FROM nginx:1.25-alpine
# (opcional) si ya tienes un nginx.conf personalizado:
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build-stage /usr/src/app/dist /usr/share/nginx/html
EXPOSE 80

FROM node:20-alpine
WORKDIR /usr/src/app

COPY package*.json ./
# Solo dependencias de producción
RUN npm ci --only=production

COPY . .
ENV NODE_ENV=production
EXPOSE 3000

CMD ["node", "./bin/www"]

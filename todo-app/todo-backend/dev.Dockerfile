FROM node:20

WORKDIR /usr/src/app

# Solo package*.json primero para aprovechar caché
COPY package*.json ./

# En desarrollo necesitamos devDependencies (nodemon, etc.)
RUN npm install

# Ahora el resto del código
COPY . .

ENV NODE_ENV=development
# Mejora el file-watching en Docker/Windows
ENV CHOKIDAR_USEPOLLING=true
ENV WATCHPACK_POLLING=true

# Arranca nodemon (ya lo tienes como "npm run dev")
CMD ["npm", "run", "dev"]

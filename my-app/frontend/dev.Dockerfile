FROM node:20

WORKDIR /usr/src/app
COPY package*.json ./
RUN npm install

# Copiamos el resto del código
COPY . .

# Vite dev server (puerto 5173) visible desde fuera del contenedor
CMD ["npm", "run", "dev", "--", "--host"]

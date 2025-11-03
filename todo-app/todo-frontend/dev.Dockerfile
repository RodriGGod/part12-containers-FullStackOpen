FROM node:20

WORKDIR /usr/src/app

# instala deps primero para cachear mejor
COPY package*.json ./
RUN npm install

# copia el resto (solo para la primera build; luego usaremos volumen)
COPY . .

# ejecuta Vite en modo dev y expón fuera del contenedor
CMD ["npm", "run", "dev", "--", "--host"]

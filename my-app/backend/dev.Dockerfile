FROM node:20

WORKDIR /usr/src/app
COPY package*.json ./
RUN npm install

# Si usas nodemon:
# RUN npm install --save-dev nodemon

COPY . .

# Opción A: tienes script "dev": "nodemon index.js"
CMD ["npm", "run", "dev"]

# Opción B: sin script, usando nodemon directamente:
# CMD ["npx", "nodemon", "index.js"]

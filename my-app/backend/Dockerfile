FROM node:20-alpine

WORKDIR /usr/src/app

# 1) Copia los package del contexto actual (que ya es ./backend)
COPY package*.json ./
RUN npm ci --omit=dev

# 2) Copia el resto del código
COPY . .

ENV NODE_ENV=production
ENV PORT=3001
EXPOSE 3001

CMD ["node", "index.js"]

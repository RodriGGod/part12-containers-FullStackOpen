FROM node:20

# 1) Directorio de trabajo aislado
WORKDIR /usr/src/app

# 2) Copia solo manifiestos primero para cachear instalación
COPY package*.json ./

# 3) Instala producción (rápido y reproducible)
RUN npm ci --omit=dev

# 4) Copia el resto del código
COPY . .

# 5) Buenas prácticas
ENV NODE_ENV=production
# Si tu app respeta PORT, puedes fijarlo o dejarlo externo
ENV PORT=3000

# 6) Ejecutar como usuario no-root
RUN useradd -m nodeuser && chown -R nodeuser:nodeuser /usr/src/app
USER nodeuser

# 7) Expón el puerto (documentativo)
EXPOSE 3000

# 8) Comando por defecto
CMD ["npm","start"]


FROM node:20-alpine
WORKDIR /app
COPY package.json /app/
COPY package-lock.json /app/ || true
RUN npm ci --no-audit --no-fund || npm install
COPY . /app
ENV NEXT_TELEMETRY_DISABLED=1
EXPOSE 3000
CMD ["npm", "run", "dev"]

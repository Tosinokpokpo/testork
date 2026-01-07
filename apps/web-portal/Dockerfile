FROM node:18-alpine

WORKDIR /app

COPY apps/web-portal/package*.json ./

RUN npm install

COPY apps/web-portal ./

RUN npm run build

EXPOSE 3000

CMD ["npm", "run", "start"]

# server/Dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./

# Install dependencies including devDependencies like nodemon
RUN npm install

COPY . .

EXPOSE 3000

CMD ["node","app.js"]

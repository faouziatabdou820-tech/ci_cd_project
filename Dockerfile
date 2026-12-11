FROM node:latest
WORKDIR /app
COPY . .
#RUN mv npm_package.json package.json && npm install
RUN npm init -y && npm install express
EXPOSE 3000
ENTRYPOINT ["node","app.js"]

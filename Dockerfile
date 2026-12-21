FROM node:22-alpine

ARG GIT_COMMIT=unknown
ENV GIT_COMMIT=${GIT_COMMIT} \
    NODE_ENV=production \
    PORT=8080

WORKDIR /app

COPY package.json ./
COPY src ./src

USER node

EXPOSE 8080

CMD ["node", "src/server.js"]

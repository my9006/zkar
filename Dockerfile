FROM node:24-alpine

WORKDIR /usr/src

RUN apk add --no-cache \
    aws-cli \
    git

WORKDIR /usr/src/karius
COPY . .

RUN npm install
RUN rm .env || true
RUN rm .env.local || true

CMD ["sh", "-c", "npm run test ${SUITE:+-- --grep \"$SUITE\"}"]
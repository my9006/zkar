FROM node:24-alpine

WORKDIR /usr/src

RUN apk add --no-cache \
    aws-cli \
    git

WORKDIR /usr/src/O2CSmokeTest
COPY . .

ARG GITHUB_TOKEN
RUN echo "@kariusdx:registry=https://npm.pkg.github.com:" > .npmrc
RUN echo "//npm.pkg.github.com/:_authToken=$GITHUB_TOKEN" >> .npmrc
RUN npm install
RUN rm .npmrc
RUN rm .env || true
RUN rm .env.local || true

CMD ["sh", "docker_entry_point.sh"]
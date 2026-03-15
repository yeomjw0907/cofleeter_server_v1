FROM node:22.21.1-alpine3.22
RUN mkdir /ROOT
WORKDIR /ROOT
COPY out/package.json /ROOT/package.json
COPY out/node_modules /ROOT/node_modules
COPY out/dist /ROOT/dist

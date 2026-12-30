FROM node:24-bookworm-slim
WORKDIR /app
RUN mkdir /data && chown node:node /data
COPY --chown=node:node server.js run-capsule.js package.json ./
COPY --chown=node:node public ./public
ENV DB_PATH=/data/park.sqlite
USER node
EXPOSE 8080
CMD ["node", "run-capsule.js"]

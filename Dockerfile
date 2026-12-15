FROM node:22-alpine
COPY installer/ /app/
ENTRYPOINT ["node", "/app/main.mjs"]

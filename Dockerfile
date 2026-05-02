FROM node:22-alpine as builder

WORKDIR /usr/src/app

COPY package*.json ./
COPY prisma ./prisma/
COPY prisma.config.ts ./

RUN npm i

COPY . .

RUN npx prisma generate

RUN npm run build 


FROM node:22-alpine

WORKDIR /usr/src/app

COPY package*.json ./

RUN npm i --omit=dev

COPY prisma ./prisma/
COPY prisma.config.ts ./

COPY --from=builder /usr/src/app/dist ./dist

EXPOSE 3333

CMD ["sh", "-c", "npx prisma migrate deploy && node dist/main.js"]
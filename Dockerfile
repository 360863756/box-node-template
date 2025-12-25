FROM node:16.14.0 AS builder
COPY . /usr/app     
WORKDIR /usr/app

RUN cd /usr/app &&npm install -g npm@8.3.1 && npm install --legacy-peer-deps && npm dedupe --force
RUN npm run build

FROM nginx AS worker
RUN mkdir -p /data/adm
COPY --from=builder /usr/app/dist /data/adm
COPY --from=builder /usr/app/*.conf /etc/nginx/conf.d/
#ADD nginx/nginx.conf /etc/nginx/nginx.conf
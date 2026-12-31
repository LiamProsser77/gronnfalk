FROM alpine

RUN apk update && apk add git nodejs npm busybox-extras

RUN git clone https://github.com/LiamProsser77/gronnfalk.git /app
WORKDIR /app

RUN npm --save-dev install express && npm audit fix

EXPOSE 3000 8080

CMD ["sh", "-c", "npm run start & httpd -f -p 8080 -h /app"]

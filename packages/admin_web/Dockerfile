
FROM nginx:1.28.0-alpine3.21-slim as runner

ENV NODE_ENV production

COPY ./dist /usr/share/nginx/html

RUN touch /etc/nginx/conf.d/default.conf

RUN <<EOF
echo "server {" >> /etc/nginx/conf.d/default.conf
echo "  listen 80;" >> /etc/nginx/conf.d/default.conf
echo "" >> /etc/nginx/conf.d/default.conf
echo "  gzip on;" >> /etc/nginx/conf.d/default.conf
echo "  gzip_proxied any;" >> /etc/nginx/conf.d/default.conf
echo "  gzip_comp_level 6;" >> /etc/nginx/conf.d/default.conf
echo "  gzip_buffers 16 8k;" >> /etc/nginx/conf.d/default.conf
echo "  gzip_http_version 1.1;" >> /etc/nginx/conf.d/default.conf
echo "  gzip_types text/css application/javascript application/json application/font-woff application/font-tff image/gif image/png image/svg+xml application/octet-stream;" >> /etc/nginx/conf.d/default.conf
echo "  gzip_vary on;" >> /etc/nginx/conf.d/default.conf
echo "" >> /etc/nginx/conf.d/default.conf
echo "  location / {" >> /etc/nginx/conf.d/default.conf
echo "    root   /usr/share/nginx/html;" >> /etc/nginx/conf.d/default.conf
echo "    index  index.html index.htm;" >> /etc/nginx/conf.d/default.conf
echo "    try_files $uri /index.html =404;" >> /etc/nginx/conf.d/default.conf
echo "  }" >> /etc/nginx/conf.d/default.conf
echo "" >> /etc/nginx/conf.d/default.conf
echo "  error_page   500 502 503 504  /50x.html;" >> /etc/nginx/conf.d/default.conf
echo "" >> /etc/nginx/conf.d/default.conf
echo "  location = /50x.html {" >> /etc/nginx/conf.d/default.conf
echo "    root   /usr/share/nginx/html;" >> /etc/nginx/conf.d/default.conf
echo "  }" >> /etc/nginx/conf.d/default.conf
echo "}" >> /etc/nginx/conf.d/default.conf
EOF

CMD ["nginx", "-g", "daemon off;"]

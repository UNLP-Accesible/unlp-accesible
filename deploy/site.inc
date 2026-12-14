# Shared by the HTTP and HTTPS servers: allowlist and reverse proxy.
# Allowlist. Everything else gets 403.
allow 163.10.0.0/16;
allow 10.0.0.0/8;
allow 192.168.120.0/24;
# Compose network gateway: requests made from the VM itself.
allow 172.30.250.1;
deny all;

client_max_body_size 1m;
client_body_timeout 15s;
client_header_timeout 15s;
send_timeout 30s;

# Docker DNS, resolved at request time so a recreated app container is found.
resolver 127.0.0.11 valid=10s ipv6=off;
set $app_upstream http://app:3000;

# No TRACE, PUT, DELETE or PATCH: the site does not use them.
if ($request_method !~ ^(GET|HEAD|POST|OPTIONS)$) {
    return 405;
}

location / {
    proxy_pass $app_upstream;
    proxy_http_version 1.1;
    proxy_set_header Connection "";
    proxy_set_header Host $http_host;
    proxy_set_header X-Real-IP $remote_addr;
    # Overwrite, never append: client-supplied values are not trusted.
    proxy_set_header X-Forwarded-For $remote_addr;
    proxy_set_header X-Forwarded-Host $http_host;
    proxy_set_header X-Forwarded-Proto $scheme;
    proxy_set_header Forwarded "";
    proxy_hide_header X-Powered-By;
    proxy_read_timeout 60s;
}

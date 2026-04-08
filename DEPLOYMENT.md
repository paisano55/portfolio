# Deployment Notes

## Current layout

- `portfolio.service` runs Next.js on `127.0.0.1:3000`.
- Nginx terminates public HTTP/HTTPS and proxies to the app.
- Shared proxy behavior lives in `/etc/nginx/snippets/proxy-common.conf`.

## Adding another service later

1. Run the new app on a different local port, for example `127.0.0.1:3001`.
2. Add a new Nginx site file in `/etc/nginx/sites-available/`.
3. Set `server_name` to the new subdomain, for example `api.kimhm.in`.
4. Proxy that host to the new local port.
5. Enable the site with a symlink into `/etc/nginx/sites-enabled/`.
6. Run `sudo nginx -t && sudo systemctl reload nginx`.
7. Issue a certificate with `sudo certbot --nginx -d <host>`.

## HTTPS issuance

`certbot --nginx` will only work after the domain's DNS points to this server.

This server's public IPv4 is currently `152.67.206.99`.

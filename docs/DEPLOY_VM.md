# Deploying on the CERT VM

The VM runs two containers with Docker Compose: the application (no published ports) and an nginx gateway that
publishes IPv4 ports 80 and 3000 and only accepts requests from the source ranges listed in
[`deploy/nginx.conf`](../deploy/nginx.conf). Requires Docker Compose 2.24 or newer.

## Configuration

Create `.env` in the project root from `.env.example`, then restrict it:

```sh
cp .env.example .env
chmod 600 .env
```

- `NEXT_PUBLIC_SANITY_PROJECT_ID` and `NEXT_PUBLIC_SANITY_DATASET` are public and baked in at build time.
- `NEXT_PUBLIC_FORM_ACTION_HOSTS` is optional: extra hosts that forms may post to (comma separated).
- `SANITY_API_READ_TOKEN` is a secret, read only when the container starts. Use a read-only (viewer) token.

## Deploy or update

Run from the project root:

```sh
docker compose -f compose.prod.yml -f deploy/compose.vm.yml up -d --build --remove-orphans
docker compose -f compose.prod.yml -f deploy/compose.vm.yml ps
curl -sS -o /dev/null -w '%{http_code}\n' http://127.0.0.1/
```

Both services must be `healthy` and the request must return `200`. Containers restart automatically after a reboot.

After editing `deploy/nginx.conf`, recreate the gateway:

```sh
docker compose -f compose.prod.yml -f deploy/compose.vm.yml up -d --force-recreate gateway
```

## Network notes

- Docker-published ports are **not** filtered by the host input firewall. The nginx allowlist is the control;
  never publish the app service directly.
- Reloading nftables removes Docker's rules. Restart Docker afterwards. Without those rules, connections reach
  the gateway through Docker's userland proxy and appear to come from the Compose gateway address, which is
  allowed. An administrator should either set `"userland-proxy": false` in the Docker daemon or add equivalent
  source filtering to the `DOCKER-USER` chain.
## HTTPS

Browsers only enable the installable app and offline reading over HTTPS (or on `localhost`, for example through an
SSH tunnel). Over plain HTTP the site works, but it cannot be installed.

Ask the infrastructure team for a DNS name and a certificate for it. Then place `fullchain.pem` and `privkey.pem`
in `deploy/certs/` (never commit them; the key must be readable by the gateway user, uid 101) and run:

```sh
docker compose -f compose.prod.yml -f deploy/compose.vm.yml -f deploy/compose.tls.yml up -d
```

Add the HTTPS origin to the CORS origins of the Sanity project, with credentials, to use the Studio there.

## Host maintenance (needs an administrator)

- Apply pending system updates and enable `unattended-upgrades`.
- Use SSH keys and disable SSH password authentication.
- Remove old copies of the project that contain `.env` files, and rotate the Sanity token.

# Docker Compose Instructions

Requires Docker Compose 2.24 or newer.

## Development

Uses `compose.yml` and reads `.env.local`. The server is only reachable from your machine.

```sh
docker compose up --build
```

## Production

Uses `compose.prod.yml` and reads `.env` (see [DOCKER.md](./DOCKER.md) for the variables).

```sh
docker compose -f compose.prod.yml up -d --build
```

The application listens on `http://127.0.0.1:3000`. To serve other machines behind an IP allowlist, see
[DEPLOY_VM.md](./DEPLOY_VM.md).

# Docker Instructions

## Setup environment variables

```sh
cp .env.example .env
chmod 600 .env
# Fill in the values
```

`NEXT_PUBLIC_*` values are public and needed at **build** time. `SANITY_API_READ_TOKEN` is a secret and is only
given to the container at **run** time. Never pass it with `--build-arg`: build arguments can be read by anyone
who has the image.

## Development

```sh
docker build --target development -t unlp-accesible:dev .
docker run --rm -p 127.0.0.1:3000:3000 --env-file .env unlp-accesible:dev
```

## Production

```sh
docker build --target production \
  --build-arg NEXT_PUBLIC_SANITY_PROJECT_ID=your-project-id \
  --build-arg NEXT_PUBLIC_SANITY_DATASET=production \
  -t unlp-accesible:prod .

docker run --rm -p 127.0.0.1:3000:3000 --env-file .env unlp-accesible:prod
```

The application is available at `http://localhost:3000`.

Docker-published ports bypass most host firewalls, so keep the `127.0.0.1:` prefix unless a gateway filters the
traffic (see [DEPLOY_VM.md](./DEPLOY_VM.md)).

## Published image

CI publishes `ulisesjeremias/unlp-accesible` with the tags `latest` and the commit SHA, only after type-check,
lint and build pass on `main`.

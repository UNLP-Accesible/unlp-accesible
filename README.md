# UNLP AcceSÍble

Website about accessibility and disability for the Universidad Nacional de La Plata (UNLP). The content is in
Spanish and is edited in [Sanity](https://www.sanity.io/).

> **En pocas palabras:** es el sitio web de accesibilidad de la UNLP. Los textos e imágenes se editan desde el
> panel en `/studio`, sin tocar código.

## What it is made of

- [Next.js](https://nextjs.org/) (React and TypeScript) for the website.
- Sanity as the content manager, with its editor (Studio) at `/studio`.
- Tailwind CSS for styles.
- Docker for running it on a server.

## Run it on your computer

You need the Node.js version in `.node-version` and [pnpm](https://pnpm.io/).

```sh
pnpm install
cp .env.example .env.local   # fill in the values
pnpm run dev
```

Open <http://localhost:3000>.

| Variable                        | Secret | What it is                                             |
| ------------------------------- | ------ | ------------------------------------------------------ |
| `NEXT_PUBLIC_SANITY_PROJECT_ID` | No     | Sanity project identifier                              |
| `NEXT_PUBLIC_SANITY_DATASET`    | No     | Sanity dataset, usually `production`                   |
| `NEXT_PUBLIC_FORM_ACTION_HOSTS` | No     | Optional. Extra hosts that forms may send data to      |
| `SANITY_API_READ_TOKEN`         | Yes    | Read-only token, used by the server for draft previews |

Never commit `.env` files or tokens.

## Useful commands

| Command               | What it does                |
| --------------------- | --------------------------- |
| `pnpm run dev`        | Development server          |
| `pnpm run type-check` | Check TypeScript types      |
| `pnpm run lint`       | Check code style and errors |
| `pnpm run build`      | Production build            |
| `pnpm run start`      | Serve the production build  |

## Contributing

Create a branch, open a pull request to `main` and fill in the template. CI checks types, lint and build.

Accessibility is the point of this site: give every image a description, label every form field, use real
headings and test with the keyboard.

## Documentation

- [Docker](./docs/DOCKER.md) and [Docker Compose](./docs/DOCKER_COMPOSE.md)
- [Deploying on the CERT VM](./docs/DEPLOY_VM.md)
- [Security policy](./docs/SECURITY.md)
- [More](./docs/README.md)

## License

See [LICENSE](./LICENSE).

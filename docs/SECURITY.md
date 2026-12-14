# Security Policy

## Reporting a vulnerability

Please **do not** open a public issue. Use GitHub's private vulnerability reporting:
**Security** tab, **Report a vulnerability**.

Include the affected URL or file, steps to reproduce and the impact you expect. Do not access, modify or
download data that is not yours, and do not run denial-of-service tests against the deployed sites.

## Supported versions

Only the latest commit on `main` is supported.

## Handling secrets

- `SANITY_API_READ_TOKEN` is injected at runtime only. It must never be a Docker build argument, an image
  layer or a committed file.
- If a secret is exposed, revoke and rotate it first, then remove the exposed copy.

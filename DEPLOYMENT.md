# Deployment

The production site lives at <https://www.alfazalaircare.com> and is deployed on
Vercel from this repository (`main` branch).

## Deploying a change

1. Commit and push to `main`.
2. Vercel builds automatically and, when the build is ready, promotes it to the
   production domain.

## Verifying a deployment

- **Vercel dashboard:** Project → *Deployments* → the newest entry should show
  `Ready` with target `Production`.
- **Live site:** open <https://www.alfazalaircare.com> in a private window.
- **Canonical URL:** the page `<head>` must contain
  `<link rel="canonical" href="https://www.alfazalaircare.com" />`.

## Project settings that must stay correct

| Setting | Required value | Why |
| --- | --- | --- |
| Framework Preset | **Next.js** | Without it Vercel builds but serves nothing → platform `404 NOT_FOUND`. |
| Root Directory | `/` | The app lives at the repository root. |
| Output Directory | *(empty — Next.js default)* | Must not be overridden. |
| Node.js Version | 26.x | Matches the version used to produce the current build. |
| Production Branch | `main` | Any other branch will not promote to production. |
| Ignored Build Step | Automatic | A custom `exit 0` command silently skips every build. |

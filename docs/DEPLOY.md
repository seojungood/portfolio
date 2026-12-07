# Deploy to Hostinger

This site is a **static React + Vite** app. On Hostinger it should run as a **Node.js Web App** with GitHub auto-build (no long-running Node server).

## What Seojun must set up once (by hand)

1. In hPanel, open the `seojunchung.com` site (or **Websites → Add Website → Push your code, we host it** if converting from classic `public_html` upload).
2. Choose **Connect with GitHub** and install/authorize the Hostinger GitHub App on the `seojungood/portfolio` repository.
3. Confirm build settings:
   - Application type: `react` (Vite)
   - Branch: `main` (or the branch you want live)
   - Node.js version: `20` or `22`
   - Build script: `build`
   - Output directory: `dist`
   - Entry file: leave empty (static)
4. Click **Deploy** for the first build. Leave auto-deployment on so every push to that branch rebuilds.
5. Keep the existing domain DNS on Hostinger (`www` / apex). No credentials belong in the repo.

SPA deep links (`/projects`, `/about`) are served by Hostinger’s React/Vite static fallback to `index.html`.

## Optional: GitHub Actions → SFTP/SSH

`.github/workflows/deploy-hostinger.yml` is **manual only** (`workflow_dispatch`) and expects secrets that do not exist yet. Do not enable it until you create:

- `HOSTINGER_SSH_HOST`
- `HOSTINGER_SSH_PORT` (often `65002`)
- `HOSTINGER_SSH_USER`
- `HOSTINGER_SSH_KEY`
- `HOSTINGER_REMOTE_PATH` (e.g. `public_html`)

Never paste secret values into chat, issues, or commits.

## Optional: Hostinger API / MCP

You can later use Hostinger’s API token or `@hostinger/mcp` / Connector for agent-driven deploys. Store the token only in hPanel / local secret storage — not in this repository.

## Local production check

```bash
npm ci
npm run build
npm run preview
```

# Jeopardy

## Deploy to a VPS

Production uses Docker Compose, GitHub Container Registry (GHCR), and Caddy for HTTPS. A push to `main` builds frontend and backend images, publishes them to GHCR, copies the Compose/Caddy config to the VPS, then pulls and restarts the services.

### One-time server setup

Use an Ubuntu 24.04 VPS with a public IPv4 address and a domain name. Create an `A` record for the domain pointing to the VPS. Allow inbound SSH, TCP ports 80 and 443, and UDP port 443 in the provider firewall. Install Docker Engine and the Docker Compose plugin using the [official Ubuntu instructions](https://docs.docker.com/engine/install/ubuntu/).

Create a deployment user that can run Docker. On Windows, generate a dedicated key pair in PowerShell:

```powershell
ssh-keygen -t ed25519 -C jeopardy-deploy -f "$HOME\.ssh\jeopardy_deploy"
```

Leave the passphrase empty so GitHub Actions can use the key non-interactively. Add the contents of `jeopardy_deploy.pub` to the deployment user's `~/.ssh/authorized_keys` on the VPS. Give the deployment user permission to run Docker without an interactive sudo prompt, then create the deployment directory:

```sh
sudo mkdir -p /opt/jeopardy
sudo chown "$USER":"$USER" /opt/jeopardy
```

Create `/opt/jeopardy/.env` on the VPS:

```dotenv
DOMAIN=play.example.com
IMAGE_PREFIX=ghcr.io/oliveraclark/jeopardy
IMAGE_TAG=latest
```

Replace `play.example.com` with your domain. The image prefix follows this repository's current GitHub owner/repository. If you transfer or rename the repository, update the prefix here and in `.github/workflows/deploy.yml`.

### GitHub setup

In the repository's **Settings → Secrets and variables → Actions**, add these repository secrets:

- `VPS_HOST`: VPS IP address or SSH hostname.
- `VPS_USER`: deployment user's name.
- `VPS_SSH_KEY`: full contents of the private `jeopardy_deploy` key matching the public key installed for that user.
- `VPS_FINGERPRINT`: SSH server host-key fingerprint (for example, obtain it with `ssh-keyscan -t ed25519 YOUR_HOST | ssh-keygen -lf -`).

Optionally add the `VPS_PORT` Actions variable if SSH does not use port 22. The deployment user must be able to run Docker without an interactive sudo prompt. The workflow uses `GITHUB_TOKEN` to publish and pull this repository's GHCR images.

Push or merge to `main`; follow the **Deploy** workflow under the repository's **Actions** tab. You can also run that workflow manually to redeploy the latest selected commit.

### Restart and game data

To restart the currently deployed containers over SSH:

```sh
cd /opt/jeopardy
docker compose --env-file .env restart
```

A push to `main` automatically builds and deploys new images. The backend stores games and contestants in memory, so a backend restart or redeploy ends the current game and clears its data. Start the server/deployment before game day and avoid redeploying while playing.

### Local development

Run the API on `http://localhost:5238` and the frontend with `npm start` in `jeopardyfrontend`. The frontend's development proxy forwards `/api` and `/gameHub` requests to the local API.
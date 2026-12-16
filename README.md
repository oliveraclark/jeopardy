# Jeopardy

A web app that plays the popular game Jeopardy. Hosts can create games and other players can join with a code. The game features 6 categories with 7 questions each ranging from $100 to $700. Contestants join on their phone and interact with a buzzer to answer a question. The host can also join on a separte device to control a soundboard.

## Features

- 42 questions
- Multi-player
- Sound board
- Multi-media questions.

## Tech Stack

- Frontend: React
- Backend: .NET with SignalR

## Getting Started

### Prerequisites

- .NET 10
- Node.js 22
- npm
- Git

### Installation

```bash
# Clone the repository
git clone https://github.com/oliveraclark/jeopardy
cd jeopardy

# Install dependencies
cd jeopardybackend.API
dotnet restore

cd ../jeopardyfrontend
npm ci
```

### Configuration

No application-specific environment variables are required for local development.

The frontend connects to the backend through the `/gameHub` SignalR endpoint, and the backend allows requests from `http://localhost:3000`.

### Running Locally

Start the backend:

```bash
cd jeopardybackend.API
dotnet run
```

The API will be available at `http://localhost:5238`.

In a separate terminal, start the frontend:

```bash
cd jeopardyfrontend
npm install
npm start
```

Open `http://localhost:3000` in a browser.

## Usage

1. Open the application.
2. Create a game
3. Enter a contestant name and game code to join a game on a separte private browswer window.
4. Let the host select a question
5. Use the contestant buzzer to answer a question.
6. Let the host navigate to /game/host/[CODE]
7. Use the soundboard by selecting the contestant and clicking the buttons

When deployed, the frontend proxies API and SignalR requests to the backend through the same origin.

## Testing

Run the frontend test suite:

```bash
cd jeopardyfrontend
npm test
```

Build the frontend to verify a production bundle:

```bash
npm run build
```

Build the backend:

```bash
cd ../jeopardybackend.API
dotnet build
```

## Deployment

The repository includes Dockerfiles for the frontend and backend, plus Docker Compose and Caddy configuration in `deploy/`.

Create `deploy/.env`:

```dotenv
IMAGE_PREFIX=<container-registry-and-image-prefix>
IMAGE_TAG=latest
DOMAIN=<your-domain>
```

Build and publish the container images, then start the deployment stack:

```bash
cd deploy
docker compose pull
docker compose up -d
```

Caddy automatically serves the frontend and obtains TLS certificates for `DOMAIN`. The frontend Nginx configuration routes `/api/` and `/gameHub` to the backend container.

## Project Structure

```text
.
├── deploy/
│   ├── Caddyfile
│   └── compose.yaml
├── jeopardybackend.API/
│   ├── Controllers/
│   ├── DTOs/
│   ├── Hubs/
│   ├── Models/
│   ├── Repositories/
│   ├── Services/
│   └── Program.cs
└── jeopardyfrontend/
    ├── nginx/
    ├── public/
    └── src/
        ├── components/
        ├── hooks/
        ├── pages/
        ├── services/
        └── types/
```

## Environment Variables

| Variable | Description | Required |
| --- | --- | :---: |
| `IMAGE_PREFIX` | Container registry and image prefix used to find the backend and frontend images | Yes |
| `IMAGE_TAG` | Docker image tag; defaults to `latest` | No |
| `DOMAIN` | Public domain used by Caddy | Yes |

## Contributing

1. Fork the repository.
2. Create a feature branch.
3. Make and test your changes.
4. Commit your changes.
5. Open a pull request.

## License

No license has been specified for this project.

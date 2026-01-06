# Containerization

Build the production image:

```bash
docker build -t todo-app:latest .
```

Run the container:

```bash
docker run -p 3000:3000 --env NODE_ENV=production todo-app:latest
```

Or using docker-compose:

```bash
docker-compose up --build -d
```

Notes:
- The Dockerfile uses a multi-stage build: first stage installs dependencies and runs `npm run build`; second stage copies the build output and runs `npm start`.
- For local development with live reload, continue using `npm run dev` locally or run a development container that mounts the project directory.

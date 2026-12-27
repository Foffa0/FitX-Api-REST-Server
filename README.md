# FitX API

## Build and save the Docker image

You need [Docker](https://docs.docker.com/get-docker/) installed and running. Run the commands from the project root.

1. Build the image:

   ```sh
   docker build . -t fitx-api
   ```

2. Save it to a file:

   ```sh
   docker save fitx-api -o fitxApi.tar
   ```

To use the image on another machine, copy `fitxApi.tar` there and load it:

```sh
docker load -i fitxApi.tar
```

## API key

Set the `API_KEY` environment variable to require a key on every endpoint. Clients send it in the `X-API-Key` header. Without `API_KEY`, the API is open and the server logs a warning at startup.

Generate a key:

```sh
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

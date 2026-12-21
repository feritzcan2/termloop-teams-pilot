# termloop-teams-pilot

A deliberately small HTTP service used to try out an automated pull-request
pipeline. It has no runtime or development dependencies: only Node.js 22.

## Run

```sh
npm start            # listens on 0.0.0.0:8080
PORT=3000 npm start  # pick another port
```

Environment variables:

| Variable     | Default   | Used by    |
| ------------ | --------- | ---------- |
| `PORT`       | `8080`    | server     |
| `GIT_COMMIT` | `unknown` | `/version` |
| `APP_ENV`    | `local`   | `/version` |

With Docker:

```sh
docker build --build-arg GIT_COMMIT=$(git rev-parse --short HEAD) -t pilot .
docker run --rm -p 8080:8080 -e APP_ENV=staging pilot
```

## Test

```sh
npm test
```

Tests use `node:test` and start the server on an ephemeral port.

## Endpoints

All responses are JSON (`application/json; charset=utf-8`).

| Method | Path              | Response                                                  |
| ------ | ----------------- | --------------------------------------------------------- |
| GET    | `/health`         | `200 {"status":"ok"}`                                     |
| GET    | `/version`        | `200 {"version":"…","commit":"…","environment":"…"}`      |
| GET    | `/greet?name=Ada` | `200 {"message":"Hello, Ada!"}`                           |
| GET    | any other path    | `404 {"error":"not found"}`                               |
| other  | any path          | `405 {"error":"method not allowed"}`                      |

`name` defaults to `world`, is trimmed, and is capped at 64 characters.
`shout=1` upper-cases the greeting.

## Branch flow

- `development` is the integration branch and the default branch.
- `master` is production.
- Changes arrive by pull request: feature branches open pull requests against
  `development`; once merged there, `development` is promoted to `master` by
  another pull request.
- CI (`.github/workflows/ci.yml`) runs `npm test` on every pull request and
  push targeting either branch.

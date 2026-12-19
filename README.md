# devdigest-ci-demo

A tiny demo repository for trying DevDigest's Export to CI: a DevDigest
review agent runs on each pull request through GitHub Actions.

- `api/` holds HTTP handlers.
- `service/` holds business logic and access checks.
- `db/` holds the database client.

See [docs/architecture.md](docs/architecture.md) for the layer rules.

# Architecture rules

## Layer boundaries

- Module `api/` does not import `db/` directly. HTTP handlers in `api/` reach
  the database only through functions in `service/`.
- Module `service/` may import `db/`.
- Module `db/` imports neither `api/` nor `service/`.

Reason: `service/` owns transactions and access checks, so a handler that
queries `db/` directly skips them.

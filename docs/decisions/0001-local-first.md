# ADR 0001: Local-first single-user MVP

- Status: Accepted
- Date: 2026-12-14

## Context

The MVP should be usable without paid infrastructure and should keep imported audio on the user's computer. Storage location and bounded processing are important.

## Decision

- Store original audio and derived artifacts in a configurable local data directory.
- Default the project-relative data directory to `./data`.
- Use SQLite for the initial persistence layer.
- Keep FastAPI bound to `127.0.0.1` during local development.
- Design ownership and repository interfaces so multi-user and alternate storage backends can be introduced later without adding cloud infrastructure to the MVP.

## Consequences

Positive:
- No hosting or database subscription is required.
- Audio remains under the user's local filesystem control.
- Development and testing can run offline after dependencies are installed.

Trade-offs:
- The user is responsible for local backups.
- Browser access is limited to the machine running the API.
- Multi-device synchronization is not part of the MVP.
- SQLite write concurrency must be considered when background jobs are introduced.

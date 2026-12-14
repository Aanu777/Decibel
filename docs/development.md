# Development guide

## Workflow

Use the ECC sequence for every behavior change:

1. RED — write a focused test and run it to confirm the expected failure.
2. GREEN — implement the smallest change that satisfies the test.
3. REFACTOR — improve structure without changing behavior.
4. REVIEW — inspect security, error handling, edge cases and resource usage.
5. VERIFY — run focused and full checks; report only observed results.

## Branching

Use short-lived branches named `feat/<scope>`, `fix/<scope>`, or `docs/<scope>`. Keep commits focused and descriptive.

## Python quality gates

```powershell
pytest
ruff check .
ruff format --check .
```

## Frontend quality gates

```powershell
npm run typecheck
npm run lint
npm run build
```

## Resource constraints

- Start with one audio worker.
- Enforce upload byte and duration limits before decoding.
- Avoid loading multiple full-resolution files into memory.
- Generate reduced waveform data for UI rendering.
- Keep temporary processing files under the configured data directory.
- Clean up abandoned temporary files safely.

## Security baseline

- Bind the local API to loopback.
- Do not expose the service to a LAN or public network without authentication and authorization.
- Validate actual media content; do not trust filename extensions or client MIME types.
- Use generated internal file identifiers, not user-provided paths.
- Never log secrets or raw audio contents.

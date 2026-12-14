# decibel

**Music Intelligence Studio** — understand your sound.

A local-first audio analysis workspace. The MVP will focus on importing a personal audio library, extracting technical metadata, estimating tempo and key, inspecting audio visually, and comparing tracks.

## Phase 00 — Foundation

- FastAPI backend skeleton with a versioned health endpoint
- Next.js App Router frontend shell
- Environment/configuration conventions
- Local data-directory policy
- Pytest and Ruff configuration
- Architecture and development documentation

Audio ingestion, database models, background processing, and analysis algorithms are deferred to later tested phases.

## Requirements

- Python 3.11+
- Node.js 20.9+
- npm
- FFmpeg will be required when audio processing is introduced; it is not required for this foundation.

## Backend (PowerShell)

```powershell
cd D:\decibel
py -3.11 -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install --upgrade pip
pip install -e ".[dev]"
Copy-Item .env.example .env
uvicorn decibel_api.main:app --app-dir backend/src --reload
```

Health check: `http://127.0.0.1:8000/api/v1/health`

Run checks: `pytest`, `ruff check .`, `ruff format --check .`.

## Frontend (second terminal)

```powershell
cd D:\decibel\frontend
npm install
npm run dev
```

Open `http://localhost:3000`.

## Local-first storage

Runtime data is stored under `./data` by default. Override it with `DECIBEL_DATA_DIR` in `.env`. Do not commit audio files, generated artifacts, databases, secrets, or user exports.

## Engineering rules

- Use RED → GREEN → REFACTOR for behavior changes.
- Keep audio processing out of HTTP request handlers.
- Treat uploaded filenames, extensions, MIME types, and claimed durations as untrusted.
- Store originals separately from derived artifacts.
- Bind the API to loopback (`127.0.0.1`) during local development.
- Add authentication before exposing the service beyond the local machine.

**Phase 00 is a foundation, not a complete product.** No upload endpoint, database, audio decoding, or analysis algorithm is implemented yet.

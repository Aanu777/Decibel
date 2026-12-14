# Architecture

## System boundary

The initial product is a single-user application bound to the local machine. The browser UI communicates with a local FastAPI service. Audio files and derived artifacts remain in a configurable local data directory.

```text
Browser (Next.js)
      |
      | HTTP / JSON (loopback only)
      v
FastAPI application
      |
      +---- application services (future)
      |
      +---- SQLite database (future)
      |
      +---- local media store (future)
                    |
                    +---- original audio
                    +---- waveform previews
                    +---- spectrogram artifacts
                    +---- analysis exports

Background worker (future)
      |
      +---- FFmpeg decoding
      +---- librosa analysis
```

## Architectural rules

1. HTTP handlers validate requests and delegate work; they do not run expensive DSP.
2. The original media file is immutable after import.
3. Derived artifacts are versioned by analysis engine and configuration.
4. Long-running work is represented by persistent jobs.
5. The storage interface must not assume cloud object storage.
6. User ownership is represented in the domain model before multi-user access is enabled.
7. The API remains loopback-only until authentication, authorization, and deployment hardening exist.

## Initial data layout

```text
data/
├── database/
├── media/
│   └── originals/
├── artifacts/
│   ├── waveforms/
│   └── spectrograms/
├── exports/
└── temp/
```

The application will create these directories when the storage subsystem is implemented, not during module import.

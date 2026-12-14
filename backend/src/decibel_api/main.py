from fastapi import FastAPI

from decibel_api.api.routes.health import router as health_router
from decibel_api.config import get_settings


def create_app() -> FastAPI:
    settings = get_settings()
    app = FastAPI(
        title=settings.app_name,
        version="0.1.0",
        summary="Local-first music intelligence and audio analysis studio",
        docs_url="/docs" if settings.environment == "development" else None,
        redoc_url=None,
    )
    app.include_router(health_router, prefix=settings.api_prefix)
    return app


app = create_app()

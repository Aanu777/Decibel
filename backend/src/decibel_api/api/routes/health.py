from fastapi import APIRouter

from decibel_api.config import get_settings

router = APIRouter(tags=["system"])


@router.get("/health", summary="Application health check")
def health_check() -> dict[str, str]:
    settings = get_settings()
    return {
        "status": "ok",
        "application": settings.app_name,
        "environment": settings.environment,
    }

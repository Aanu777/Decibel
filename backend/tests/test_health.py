def test_health_endpoint_returns_ok(client):
    response = client.get("/api/v1/health")

    assert response.status_code == 200
    assert response.json() == {
        "status": "ok",
        "application": "decibel",
        "environment": "development",
    }


def test_unknown_route_returns_404(client):
    response = client.get("/api/v1/not-a-route")

    assert response.status_code == 404

use axum::{Json, Router, routing::get};
use serde::Serialize;

#[derive(Serialize)]
struct HealthResponse {
    status: &'static str,
    service: &'static str,
}

async fn health() -> Json<HealthResponse> {
    Json(HealthResponse {
        status: "ok",
        service: "oserp-api",
    })
}

#[tokio::main]
async fn main() {
    let app = Router::new().route("/api/health", get(health));
    let listener = tokio::net::TcpListener::bind("127.0.0.1:8000")
        .await
        .expect("failed to bind API listener");

    println!(
        "OSERP API listening on http://{}",
        listener.local_addr().unwrap()
    );
    axum::serve(listener, app).await.expect("API server failed");
}

#[cfg(test)]
mod tests {
    use super::health;

    #[tokio::test]
    async fn health_endpoint_reports_service_status() {
        let response = health().await.0;
        let json = serde_json::to_value(response).unwrap();

        assert_eq!(json["status"], "ok");
        assert_eq!(json["service"], "oserp-api");
    }
}

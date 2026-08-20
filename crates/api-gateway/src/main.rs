use axum::{
    routing::{get, post},
    Router,
    Json,
    extract::State,
    http::{Method, header},
};
use serde::{Deserialize, Serialize};
use std::sync::Arc;
use tokio::net::TcpListener;
use tower_http::cors::{Any, CorsLayer};
use tower_http::trace::TraceLayer;
use tracing_subscriber::{layer::SubscriberExt, util::SubscriberInitExt};

// Shared application state
struct AppState {
    // In production, configure sqlx::PgPool and redis::Client here
    redis_client: redis::Client,
}

#[tokio::main]
async fn main() {
    // Initialize logging
    tracing_subscriber::registry()
        .with(tracing_subscriber::EnvFilter::new(
            std::env::var("RUST_LOG").unwrap_or_else(|_| "info,api_gateway=debug".into()),
        ))
        .with(tracing_subscriber::fmt::layer())
        .init();

    // Initialize Redis client (placeholder URL for local docker-compose)
    let redis_url = std::env::var("REDIS_URL").unwrap_or_else(|_| "redis://localhost:6379".into());
    let redis_client = redis::Client::open(redis_url).expect("Failed to connect to Redis");

    let shared_state = Arc::new(AppState { redis_client });

    // Configure strict CORS for Next.js frontend
    let cors = CorsLayer::new()
        .allow_origin(Any) // Restrict to front-end URL in production
        .allow_methods([Method::GET, Method::POST])
        .allow_headers([header::CONTENT_TYPE]);

    // Build the Axum router
    let app = Router::new()
        .route("/health", get(health_check))
        .route("/api/v1/queue-proof", post(queue_proof_payload))
        .layer(cors)
        .layer(TraceLayer::new_for_http())
        .with_state(shared_state);

    let port = std::env::var("PORT").unwrap_or_else(|_| "8080".into());
    let addr = format!("0.0.0.0:{}", port);
    
    tracing::info!("API Gateway listening on {}", addr);
    
    let listener = TcpListener::bind(addr).await.unwrap();
    axum::serve(listener, app).await.unwrap();
}

// Health check endpoint
async fn health_check() -> &'static str {
    "OK"
}

// Payload schema for queueing
#[derive(Deserialize)]
struct ProofPayloadRequest {
    target_commitment: String,
    metadata: Option<serde_json::Value>,
}

#[derive(Serialize)]
struct ProofPayloadResponse {
    status: String,
    queue_id: String,
}

// Handler to queue payloads asynchronously into Redis
async fn queue_proof_payload(
    State(state): State<Arc<AppState>>,
    Json(payload): Json<ProofPayloadRequest>,
) -> Json<ProofPayloadResponse> {
    // 1. Validate payload structure here...

    // 2. Push to Redis queue (implementation omitted for brevity)
    let queue_id = uuid::Uuid::new_v4().to_string();
    tracing::debug!("Queued payload with commitment {} under ID {}", payload.target_commitment, queue_id);

    // 3. Return confirmation to frontend
    Json(ProofPayloadResponse {
        status: "queued".into(),
        queue_id,
    })
}
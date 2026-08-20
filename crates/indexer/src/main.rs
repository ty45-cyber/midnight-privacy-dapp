use sqlx::postgres::PgPoolOptions;
use std::time::Duration;

#[tokio::main]
async fn main() {
    // Initialize logging
    tracing_subscriber::fmt()
        .with_env_filter("info,indexer=debug")
        .init();

    tracing::info!("Starting Event Indexer Worker...");

    // Connect to PostgreSQL
    let database_url = std::env::var("DATABASE_URL")
        .unwrap_or_else(|_| "postgres://postgres:password@localhost:5432/midnight_indexer".into());

    let pool = PgPoolOptions::new()
        .max_connections(5)
        .connect(&database_url)
        .await
        .expect("Failed to connect to PostgreSQL");

    // Start the polling loop
    run_polling_loop(pool).await;
}

// Simulates polling the Midnight Node RPC for contract state changes
async fn run_polling_loop(db_pool: sqlx::PgPool) {
    let mut last_processed_block = 0;

    loop {
        tracing::debug!("Polling Midnight node from block {}...", last_processed_block);

        // In production: Use Midnight RPC SDK or WebSocket subscription here
        // Example logic:
        // 1. Fetch new blocks.
        // 2. Filter for transactions interacting with `contractAddressMock`.
        // 3. Extract the new `target_commitment` and `sequence_nonce`.
        
        // Mocking a discovered event:
        let discovered_event = Some((
            "0xabc123...mock_hash", // commitment_root
            last_processed_block + 1 // mock block increment
        ));

        if let Some((commitment, block_num)) = discovered_event {
            // 4. Persist to Relational DB
            match sqlx::query!(
                r#"
                INSERT INTO public_state_events (commitment_root, block_number)
                VALUES ($1, $2)
                ON CONFLICT DO NOTHING
                "#,
                commitment,
                block_num as i64
            )
            .execute(&db_pool)
            .await
            {
                Ok(_) => {
                    tracing::info!("Indexed new commitment: {} at block {}", commitment, block_num);
                    last_processed_block = block_num;
                }
                Err(e) => tracing::error!("Database insertion failed: {}", e),
            }
        }

        // Delay before polling next block
        tokio::time::sleep(Duration::from_secs(5)).await;
    }
}
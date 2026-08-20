-- Database initialization for the Indexer worker
CREATE TABLE IF NOT EXISTS public_state_events (
    id SERIAL PRIMARY KEY,
    commitment_root VARCHAR(66) NOT NULL,
    block_number BIGINT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT unique_commitment_block UNIQUE (commitment_root, block_number)
);

CREATE INDEX IF NOT EXISTS idx_public_state_block ON public_state_events(block_number);
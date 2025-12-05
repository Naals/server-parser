CREATE TABLE IF NOT EXISTS transactions (
id SERIAL PRIMARY KEY,
terminal_id TEXT NOT NULL,
version INT NOT NULL,
ts TIMESTAMP WITH TIME ZONE NOT NULL,
amount NUMERIC NOT NULL,
currency VARCHAR(8) NOT NULL,
status VARCHAR(16) NOT NULL,
raw_status TEXT,
error_code VARCHAR(64),
created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_transactions_status ON transactions(status);
CREATE INDEX IF NOT EXISTS idx_transactions_ts ON transactions(ts);
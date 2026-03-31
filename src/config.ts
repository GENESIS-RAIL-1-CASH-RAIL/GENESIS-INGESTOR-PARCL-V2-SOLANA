export const CONFIG = {
  EXCHANGE: "PARCL_V2_SOLANA" as const,
  SOURCE: "parcl-v2-solana" as const,
  TYPE: "DEX" as const,
  CHAIN: "solana" as const,
  PORT: parseInt(process.env.PORT || "10007", 10),
  SERVICE_NAME: "GENESIS-INGESTOR-PARCL-V2-SOLANA",
  API_URL: "https://api.parcl.co/v1/pools",
  TICKER_URL: "",
  INGESTION_GATE_URL: process.env.INGESTION_GATE_URL || "http://genesis-ingestion-gate:8700/ingest",
  FETCH_TIMEOUT_MS: parseInt(process.env.FETCH_TIMEOUT_MS || "10000", 10),
  VERSION: "2.0.0-sf",
};

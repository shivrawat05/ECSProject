import pg from "pg";

// Environment detection
const isProduction = process.env.NODE_ENV === "production";

// Debug to ensure env is loaded
console.log("Environment:", process.env.NODE_ENV);
if (isProduction) {
  console.log("RDS_HOSTNAME:", process.env.RDS_HOSTNAME);
  console.log("RDS_USERNAME:", process.env.RDS_USERNAME);
  console.log("RDS_PASSWORD:", process.env.RDS_PASSWORD ? "******" : undefined);
  console.log("RDS_DB_NAME:", process.env.RDS_DB_NAME);
} else {
  console.log("PG_HOST:", process.env.PG_HOST);
  console.log("PG_USER:", process.env.PG_USER);
  console.log("PG_PASSWORD:", process.env.PG_PASSWORD ? "******" : undefined);
  console.log("PG_DATABASE:", process.env.PG_DATABASE);
}

// Database configuration based on environment
const dbConfig = isProduction
  ? {
      // Production RDS Configuration
      host: process.env.RDS_HOSTNAME,
      port: parseInt(process.env.RDS_PORT || "5432", 10),
      user: process.env.RDS_USERNAME,
      password: process.env.RDS_PASSWORD,
      database: process.env.RDS_DB_NAME,
      ssl: {
        rejectUnauthorized: false, // Required for RDS SSL
      },
      // Connection pooling for production
      max: 20,
      idleTimeoutMillis: 30000,
      connectionTimeoutMillis: 2000,
    }
  : {
      // Development/Local Configuration (existing logic)
      host: process.env.PG_HOST || "localhost",
      port: parseInt(process.env.PG_PORT || "5432", 10),
      user: process.env.PG_USER || "postgres",
      password: process.env.PG_PASSWORD || "Rawat2002",
      database: process.env.PG_DATABASE || "testdb",
    };

const pool = new pg.Pool(dbConfig);

pool.on("connect", () => {
  console.log(
    `✅ Connected to PostgreSQL (${isProduction ? "RDS Production" : "Local Development"})`,
  );
});

pool.on("error", (err) => console.error("❌ PostgreSQL error:", err));

// Graceful shutdown for production
if (isProduction) {
  process.on("SIGINT", async () => {
    console.log("Closing database connections...");
    await pool.end();
    process.exit(0);
  });

  process.on("SIGTERM", async () => {
    console.log("Closing database connections...");
    await pool.end();
    process.exit(0);
  });
}

export default pool;

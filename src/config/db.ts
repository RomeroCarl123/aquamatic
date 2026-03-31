import { Pool } from "pg";
import dotenv from "dotenv";

dotenv.config();

export const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  // Only enable SSL for remote databases (like Neon)
  // Disable SSL for local PostgreSQL connections
  ssl: process.env.DATABASE_URL?.includes("localhost")
    ? false
    : {
        rejectUnauthorized: false, // REQUIRED for Neon
      },
});

// Optional: test connection
pool
  .connect()
  .then(() => console.log("Connected to database"))
  .catch((err: any) => console.error("DB Connection Error:", err));

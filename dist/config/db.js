var _a;
import { Pool } from "pg";
import dotenv from "dotenv";
dotenv.config();
export const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
    // Only enable SSL for remote databases (like Neon)
    // Disable SSL for local PostgreSQL connections
    ssl: ((_a = process.env.DATABASE_URL) === null || _a === void 0 ? void 0 : _a.includes("localhost"))
        ? false
        : {
            rejectUnauthorized: false, // REQUIRED for Neon
        },
});
// Optional: test connection
pool
    .connect()
    .then(() => console.log("Connected to database"))
    .catch((err) => console.error("DB Connection Error:", err));
//# sourceMappingURL=db.js.map
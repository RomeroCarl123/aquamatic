import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import sensorRoutes from "./routes/sensorRoutes.js";
dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());
// API root endpoint
app.get("/", (req, res) => {
    res.json({
        message: "🚀 Aquamatic Backend API",
        version: "1.0.0",
        endpoints: {
            sensors: {
                post: "/api/sensors/data - Submit sensor readings",
                get: "/api/sensors/latest - Get latest sensor data",
                manual: {
                    feed: "POST /api/sensors/feed - Manual feeding",
                    clean: "POST /api/sensors/clean - Manual cleaning"
                }
            }
        },
        status: "running"
    });
});
app.use("/api/sensors", sensorRoutes);
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`🚀 Aquamatic backend running on port ${PORT}`);
});
//# sourceMappingURL=server.js.map
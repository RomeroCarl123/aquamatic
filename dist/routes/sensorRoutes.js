import express from "express";
import { receiveSensorData, getLatestData, } from "../controllers/sensorController.js";
const router = express.Router();
// Sensor
router.post("/data", receiveSensorData);
router.get("/latest", getLatestData);
// Manual Controls (for your UI buttons)
router.post("/feed", (_, res) => {
    res.json({ action: "FEED_NOW" });
});
router.post("/clean", (_, res) => {
    res.json({ action: "CLEAN_GLASS" });
});
router.post("/change-water", (_, res) => {
    res.json({ action: "CHANGE_WATER" });
});
export default router;
//# sourceMappingURL=sensorRoutes.js.map
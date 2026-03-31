var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
import { analyzeWater } from "../services/aiService.js";
import { SensorDataModel } from "../models/sensorData.js";
export const receiveSensorData = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { temperature, ph, turbidity, oxygen } = req.body;
        if (temperature === undefined ||
            ph === undefined ||
            turbidity === undefined ||
            oxygen === undefined) {
            return res.status(400).json({ error: "Missing sensor values" });
        }
        const analysis = analyzeWater(req.body);
        const saved = yield SensorDataModel.create({
            temperature,
            ph,
            turbidity,
            oxygen,
            status: analysis.status,
            action: analysis.action,
        });
        res.json({
            success: true,
            data: saved,
        });
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ error: "Server error" });
    }
});
export const getLatestData = (_, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const latest = yield SensorDataModel.getLatest();
        res.json(latest);
    }
    catch (error) {
        res.status(500).json({ error: "Server error" });
    }
});
//# sourceMappingURL=sensorController.js.map
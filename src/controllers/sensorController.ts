import type { Request, Response } from "express";
import { analyzeWater } from "../services/aiService.js";
import { SensorDataModel } from "../models/sensorData.js";

export const receiveSensorData = async (req: Request, res: Response) => {
  try {
    const { temperature, ph, turbidity, oxygen } = req.body;

    if (
      temperature === undefined ||
      ph === undefined ||
      turbidity === undefined ||
      oxygen === undefined
    ) {
      return res.status(400).json({ error: "Missing sensor values" });
    }

    const analysis = analyzeWater(req.body);

    const saved = await SensorDataModel.create({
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
  } catch (error: any) {
    console.error(error);
    res.status(500).json({ error: "Server error" });
  }
};

export const getLatestData = async (_: Request, res: Response) => {
  try {
    const latest = await SensorDataModel.getLatest();
    res.json(latest);
  } catch (error: any) {
    res.status(500).json({ error: "Server error" });
  }
};

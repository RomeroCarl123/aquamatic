import { pool } from "../config/db.js";
import type { SensorInput, AIResult } from "../types/sensorTypes.js";

export interface SensorData extends SensorInput {
  id?: number;
  status: AIResult["status"];
  action: AIResult["action"];
  created_at?: Date;
}

export class SensorDataModel {
  // Save new sensor data
  static async create(data: SensorData): Promise<SensorData> {
    const { temperature, ph, turbidity, oxygen, status, action } = data;
    const result = await pool.query(
      `INSERT INTO sensor_data 
       (temperature, ph, turbidity, oxygen, status, action)
       VALUES ($1, $2, $3, $4, $5, $6)
       RETURNING *`,
      [temperature, ph, turbidity, oxygen, status, action],
    );

    return result.rows[0];
  }

  // Get latest sensor data
  static async getLatest(): Promise<SensorData | null> {
    const result = await pool.query(
      `SELECT * FROM sensor_data ORDER BY created_at DESC LIMIT 1`,
    );
    return result.rows[0] || null;
  }

  // Optional: get all history
  static async getAll(): Promise<SensorData[]> {
    const result = await pool.query(
      `SELECT * FROM sensor_data ORDER BY created_at DESC`,
    );
    return result.rows;
  }
}

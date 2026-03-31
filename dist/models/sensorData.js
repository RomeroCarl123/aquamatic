var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
import { pool } from "../config/db.js";
export class SensorDataModel {
    // Save new sensor data
    static create(data) {
        return __awaiter(this, void 0, void 0, function* () {
            const { temperature, ph, turbidity, oxygen, status, action } = data;
            const result = yield pool.query(`INSERT INTO sensor_data 
       (temperature, ph, turbidity, oxygen, status, action)
       VALUES ($1, $2, $3, $4, $5, $6)
       RETURNING *`, [temperature, ph, turbidity, oxygen, status, action]);
            return result.rows[0];
        });
    }
    // Get latest sensor data
    static getLatest() {
        return __awaiter(this, void 0, void 0, function* () {
            const result = yield pool.query(`SELECT * FROM sensor_data ORDER BY created_at DESC LIMIT 1`);
            return result.rows[0] || null;
        });
    }
    // Optional: get all history
    static getAll() {
        return __awaiter(this, void 0, void 0, function* () {
            const result = yield pool.query(`SELECT * FROM sensor_data ORDER BY created_at DESC`);
            return result.rows;
        });
    }
}
//# sourceMappingURL=sensorData.js.map
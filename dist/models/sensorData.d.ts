import type { SensorInput, AIResult } from "../types/sensorTypes.js";
export interface SensorData extends SensorInput {
    id?: number;
    status: AIResult["status"];
    action: AIResult["action"];
    created_at?: Date;
}
export declare class SensorDataModel {
    static create(data: SensorData): Promise<SensorData>;
    static getLatest(): Promise<SensorData | null>;
    static getAll(): Promise<SensorData[]>;
}
//# sourceMappingURL=sensorData.d.ts.map
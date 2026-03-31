export interface SensorInput {
    temperature: number;
    ph: number;
    turbidity: number;
    oxygen: number;
}
export interface AIResult {
    status: "optimal" | "warning" | "toxic";
    action: "NONE" | "CLEAN_GLASS" | "CHANGE_WATER";
}
//# sourceMappingURL=sensorTypes.d.ts.map
import type { SensorInput, AIResult } from "../types/sensorTypes";

export const analyzeWater = (data: SensorInput): AIResult => {
  const { temperature, ph, oxygen } = data;

  let status: AIResult["status"] = "optimal";
  let action: AIResult["action"] = "NONE";

  if (ph < 6.5 || ph > 8.5 || oxygen < 5 || temperature > 32) {
    status = "toxic";
    action = "CHANGE_WATER";
  } else if (ph < 6.8 || ph > 8.0 || oxygen < 6) {
    status = "warning";
    action = "CLEAN_GLASS";
  }

  return { status, action };
};

import type { Request, Response } from "express";
export declare const receiveSensorData: (req: Request, res: Response) => Promise<Response<any, Record<string, any>> | undefined>;
export declare const getLatestData: (_: Request, res: Response) => Promise<void>;
//# sourceMappingURL=sensorController.d.ts.map
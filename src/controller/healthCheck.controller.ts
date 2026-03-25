import type { Request, Response } from "express";
import { asyncHandler } from "../utilities";

const healthCheckController = asyncHandler(
  async (_req: Request, res: Response) => {
    res.status(200).json({ message: "OK" });
  },
);

export default healthCheckController;

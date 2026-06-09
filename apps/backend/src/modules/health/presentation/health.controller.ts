import { Request, Response } from "express"
import { ApiResponse } from "../../../shared/utils/ApiResponse";
import { asyncHandler } from "../../../shared/middleware/async-hanlder.middleware";
import { db } from "../../../database/connection";
import { sql } from "drizzle-orm";

export const healthController = asyncHandler(async (req: Request, res: Response) => {
    await db.execute(sql`SELECT 1`);
    ApiResponse.success(res, null, "API is running", 200);
});
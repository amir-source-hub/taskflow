import { appendFile } from "node:fs";
import { AppError } from "./AppError";

export class NotFoundError extends AppError {
    constructor(
        message: string = "Resource not found",
        errorCode: string = "NOT_FOUND"
    ) {
        super(message, 404, errorCode);
    }
}
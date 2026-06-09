import { stat } from "node:fs";
import { AppError } from "./AppError";

export class AuthorizationError extends AppError {
    constructor(
        message: string = "Insufficient permissions",
        errorCode: string = "FORBIDDEN"
    ) {
        super(message, 403, errorCode);
    }
}
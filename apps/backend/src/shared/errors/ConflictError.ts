import { AppError } from "./AppError";

export class  ConflictError extends AppError {
    constructor(
        message: string = "Resource conflict",
        errorCode: string = "CONFLICT" 
    ) {
        super(message, 409, errorCode);
    }
}
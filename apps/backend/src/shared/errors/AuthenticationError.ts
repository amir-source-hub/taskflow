import { AppError } from "./AppError";

export class AuthenticationError extends AppError {
    constructor(
        message : string = "Authentication Failed",
        errorCode : string = "INVALID_CREDENTIALS"
    ) {
        super(message, 401, errorCode);
    }
}
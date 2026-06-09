export class AppError extends Error {
    public readonly statusCode : number;
    public readonly errorCode : string;
    public readonly isOperational : boolean = true;

    constructor(
        message: string,
        statusCode: number,
        errorCode : string
    ) {
        super(message);
        this.name = this.constructor.name;
        this.statusCode = statusCode;
        this.errorCode = errorCode;

        // Maintain proper stack trace for debugging
        Error.captureStackTrace(this, this.constructor);
    }
    
}


import { Request, Response, NextFunction } from "express"
import { AppError } from "../errors"
import { logger } from "../logger";

export const errorHandler = (err : Error, req: Request, res: Response, next: NextFunction) => {

    let error = err;

    // log the error
    logger.error(`${err.name}: ${err.message}`, { 
        stack: err.stack,
        cause: (err as any).cause?.message,
        path: req.path,
        method: req.method 
    });

    // if not an app error make it one
    if (!(error instanceof AppError)) {
        error = new AppError(
            'Something went wrong', 
            500, 
            'INTERNAL_SERVER_ERROR'
        );    
    }


    res.status((error as AppError).statusCode).json({
        success : false,
        error : {
            code: (error as AppError).errorCode,
            message: error.message
        }
    });
}
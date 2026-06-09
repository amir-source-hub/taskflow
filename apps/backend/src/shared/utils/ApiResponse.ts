export class ApiResponse {
    static success(res: any, data: any, message:string = "Success", statusCode:number = 200) {
        return res.status(statusCode).json({
            success : true,
            message,
            data
        });
    }


    static created(res: any, data: any, message: string = 'Resource created successfully') {
        return this.success(res, data, message, 201);
    }

    static updated(res: any, data: any, message: string = 'Resource updated successfully') {
        return this.success(res, data, message, 200);
    }

    static removed(res: any, data: any, message: string = 'Resource removed successfully') {
        return this.success(res, data, message, 200);
    }
}
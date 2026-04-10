export class ApiError extends Error {
    statusCode: number;

    constructor(statusCode: number, message: string) {
        super(message);
        this.statusCode = statusCode;
        
        // Error --> ApiError
        this.name = this.constructor.name;
        
        // Stack trace
        Error.captureStackTrace(this, this.constructor);
    }
}

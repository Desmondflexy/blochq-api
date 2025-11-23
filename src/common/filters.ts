/* eslint-disable @typescript-eslint/no-unsafe-member-access */
import { ExceptionFilter, Catch, ArgumentsHost, HttpException, HttpStatus } from "@nestjs/common";
import { Response } from "express";

@Catch()
export class AllExceptionsFilter implements ExceptionFilter {
    catch(exception: any, host: ArgumentsHost) {
        const ctx = host.switchToHttp();
        const response = ctx.getResponse<Response>();

        let statusCode = HttpStatus.INTERNAL_SERVER_ERROR;
        let message: string | object = "Internal Server Error";

        if (exception instanceof HttpException) {
            statusCode = exception.getStatus();
            const exceptionResponse = exception.getResponse();

            if (typeof exceptionResponse === "string") {
                message = exceptionResponse;
            } else {
                message = (exceptionResponse as any).message || (exceptionResponse as any).error || message;
            }
        }

        response.status(statusCode).json({
            success: false,
            message,
            data: exception.response?.data || undefined,
            statusCode,
            errorName: exception.name,
            details: exception.message !== message ? exception.message || exception?.data?.message || "No additional details provided" : undefined,
            errorStack:
                process.env.NODE_ENV !== "production" && statusCode === HttpStatus.INTERNAL_SERVER_ERROR
                    ? exception.stack || "No stack trace available"
                    : undefined,
        });
    }
}

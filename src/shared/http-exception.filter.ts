
import { ExceptionFilter, Catch, ArgumentsHost, HttpException, HttpStatus } from '@nestjs/common';
import { Response } from 'express';
import { LoggerService } from './logger/logger.service';

@Catch()
export class HttpExceptionFilter implements ExceptionFilter {
    constructor(private loggerService: LoggerService) { }

    catch(exception: HttpException, host: ArgumentsHost) {
        const ctx = host.switchToHttp();
        const response = ctx.getResponse<Response>();
        const status = exception instanceof HttpException
            ? exception.getStatus()
            : HttpStatus.INTERNAL_SERVER_ERROR;

        const message = status === HttpStatus.INTERNAL_SERVER_ERROR ? 'Internal Server Error' : exception.message;

        this.loggerService.error(exception.message, { error: exception });

        response
            .status(status)
            .json({
                error: {
                    code: status,
                    message,
                }
            });
    }
}

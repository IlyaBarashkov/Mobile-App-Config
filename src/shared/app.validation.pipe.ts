import { BadRequestException, ValidationPipe } from "@nestjs/common";

export class AppValidationPipe extends ValidationPipe {
    constructor() {
        super({
            transform: true,
            whitelist: true,
            stopAtFirstError: true,
            exceptionFactory: (validationErrors = []) => {
                const message = validationErrors.map(err => Object.values(err.constraints ?? {})).join('. ');

                return new BadRequestException({
                    statusCode: 400,
                    message,
                });
            },
        })
    }
}
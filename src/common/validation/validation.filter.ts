import { ArgumentsHost, Catch, ExceptionFilter, Inject } from '@nestjs/common';
import { Response, Request } from 'express';
import { WINSTON_MODULE_PROVIDER } from 'nest-winston';
import { Logger } from 'winston';
import { ZodError } from 'zod';
import * as fs from 'fs';

@Catch(ZodError)
export class ValidationFilter implements ExceptionFilter<ZodError> {
  constructor(@Inject(WINSTON_MODULE_PROVIDER) private readonly logger: Logger) {}

  catch(exception: ZodError, host: ArgumentsHost) {
    const http = host.switchToHttp();
    const response = http.getResponse<Response>();
    const request = http.getRequest<Request>();
    try {
      if (request.file.path) fs.unlinkSync(request.file.path);
    } catch (error) {}

    this.logger.error(`${exception.errors[0].path} | ${exception.errors[0].message}`);

    response.status(400).json({
      statusCode: 400,
      message: `${exception.errors[0].path}, ${exception.errors[0].message}`,
    });
  }
}

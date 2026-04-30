import { Inject, Injectable, NestMiddleware } from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';
import { WINSTON_MODULE_PROVIDER } from 'nest-winston';
import { Logger } from 'winston';

@Injectable()
export class LoggingMiddleware implements NestMiddleware {
  constructor(@Inject(WINSTON_MODULE_PROVIDER) private readonly logger: Logger) {}

  use(req: Request, res: Response, next: NextFunction) {
    const method = req.method;
    const fullUrl = req.protocol + '://' + req.get('host') + req.originalUrl;

    const green = '\x1b[32m'; // ANSI escape code for green
    const reset = '\x1b[0m'; // Reset code
    const bold = '\x1b[1m';

    this.logger.info(`Request received ${bold}${method}${reset} ${green}${fullUrl}${reset}`);

    next();
  }
}

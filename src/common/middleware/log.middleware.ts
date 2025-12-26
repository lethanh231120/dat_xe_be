import { Injectable, NestMiddleware } from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';

@Injectable()
export class LoggerMiddleware implements NestMiddleware {
  use(req: Request, res: Response, next: NextFunction) {
    const { method, originalUrl, body, headers } = req;
    const now = new Date().toISOString();

    console.log(
      `LOGGER------------------: [${now}] ${method} ${originalUrl} ${headers} - body:`,
      body,
    );

    // Tiếp tục chain
    next();
  }
}

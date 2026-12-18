import {Injectable, NestMiddleware} from '@nestjs/common';
import {Request, Response, NextFunction} from 'express';


@Injectable()
export class RequestIdMiddleware implements NestMiddleware {
  use(req: any, res: Response, next: NextFunction) {
    const requestId = crypto.randomUUID();
    req['requestId'] = requestId;
    res.setHeader('x-request-id', requestId);
    next();
  }
}


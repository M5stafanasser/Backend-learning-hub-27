import {Injectable, NestInterceptor, ExecutionContext, CallHandler} from '@nestjs/common';
import {Observable,map,timestamp} from 'rxjs';


@Injectable()
export class TransformInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler<any>): Observable<any> {
    return next.handle().pipe(
      map(data => ({
        statusCode: true,
        data,
        timestamp: new Date().toISOString(),
      })),
    );
  }
}
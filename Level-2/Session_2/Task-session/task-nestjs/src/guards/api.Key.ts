import {CanActivate, ExecutionContext , ForbiddenException , Injectable} from '@nestjs/common';
import {Observable} from 'rxjs';


@Injectable()
export class ApiKeyGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest();
    const apiKey = request.headers['x-api-key'];

    if (!apiKey || apiKey !== 'lms-demo-key') 
      throw new ForbiddenException('Invalid API key');
    
    return true;
  }
}

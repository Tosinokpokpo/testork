import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { ApiResponse } from '../dto/api-response.dto';

@Injectable()
export class ResponseInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    return next.handle().pipe(
      map((data) => {
        // If already an ApiResponse, return as-is
        if (data instanceof ApiResponse) {
          return data;
        }

        // Wrap in ApiResponse
        const statusCode = context.switchToHttp().getResponse().statusCode || 200;
        return ApiResponse.ok('Success', data, statusCode);
      }),
    );
  }
}

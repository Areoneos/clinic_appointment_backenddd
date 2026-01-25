import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
  HttpStatus,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { ApiResponse } from '../http/http-response.interface';

@Injectable()
export class ResponseInterceptor<T> implements NestInterceptor<
  T,
  ApiResponse<T>
> {
  intercept(
    context: ExecutionContext,
    next: CallHandler,
  ): Observable<ApiResponse<T>> {
    const req = context.switchToHttp().getRequest();
    const res = context.switchToHttp().getResponse();
    const statusCode = res.statusCode || HttpStatus.OK;

    return next.handle().pipe(
      map((data) => {
        const message =
          res.locals?.message || this.getDefaultMessage(req.method, statusCode);

        return {
          statusCode,
          message,
          data: data ?? null,
          errorCode: null,
          errors: null,
        };
      }),
    );
  }

  private getDefaultMessage(method: string, statusCode: number): string {
    const statusMessages: Record<number, string> = {
      [HttpStatus.OK]: 'Success',
      [HttpStatus.CREATED]: 'Successfully Created',
      [HttpStatus.ACCEPTED]: 'Accepted',
      [HttpStatus.NO_CONTENT]: 'No Content',
    };

    if (statusMessages[statusCode]) return statusMessages[statusCode];

    switch (method) {
      case 'GET':
        return 'Successfully Retrieved';
      case 'POST':
        return 'Successfully Created';
      case 'PUT':
      case 'PATCH':
        return 'Successfully Updated';
      case 'DELETE':
        return 'Successfully Deleted';
      default:
        return 'Success';
    }
  }
}

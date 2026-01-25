import { HttpException, HttpStatus } from '@nestjs/common';
import { ErrorCode } from './error-codes.enum';

export class BusinessException extends HttpException {
  constructor(
    message: string,
    errorCode: ErrorCode,
    statusCode: HttpStatus = HttpStatus.BAD_REQUEST,
    errors?: any,
  ) {
    super(
      {
        message,
        errorCode,
        errors,
      },
      statusCode,
    );
  }
}

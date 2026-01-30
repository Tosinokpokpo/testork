export class ApiResponse<T = any> {
  success: boolean;
  statusCode: number;
  message: string;
  data?: T;
  error?: string;
  timestamp: string;

  constructor(
    success: boolean,
    statusCode: number,
    message: string,
    data?: T,
    error?: string,
  ) {
    this.success = success;
    this.statusCode = statusCode;
    this.message = message;
    this.data = data;
    this.error = error;
    this.timestamp = new Date().toISOString();
  }

  static ok<T>(message: string, data?: T, statusCode = 200): ApiResponse<T> {
    return new ApiResponse(true, statusCode, message, data);
  }

  static created<T>(message: string, data?: T): ApiResponse<T> {
    return new ApiResponse(true, 201, message, data);
  }

  static error(message: string, statusCode = 500, error?: string): ApiResponse {
    return new ApiResponse(false, statusCode, message, undefined, error);
  }
}

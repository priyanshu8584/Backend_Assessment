export class ApiResponse<T = unknown> {
  public readonly success: boolean;
  public readonly message: string;
  public readonly data: T | null;
  public readonly statusCode: number;

  constructor(statusCode: number, message: string, data: T | null = null) {
    this.success = statusCode >= 200 && statusCode < 300;
    this.message = message;
    this.data = data;
    this.statusCode = statusCode;
  }

  static ok<T>(data: T, message = "Success") {
    return new ApiResponse(200, message, data);
  }

  static created<T>(data: T, message = "Created successfully") {
    return new ApiResponse(201, message, data);
  }

  static noContent(message = "Deleted successfully") {
    return new ApiResponse(204, message);
  }
}

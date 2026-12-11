export class AppError extends Error {
  constructor(public readonly statusCode: number, message: string) {
    super(message);
    this.name = 'AppError';
    Object.setPrototypeOf(this, AppError.prototype);
  }

  static badRequest = (msg: string) => new AppError(400, msg);
  static unauthorized = (msg: string) => new AppError(401, msg);
  static forbidden = (msg: string) => new AppError(403, msg);
  static notFound = (msg: string) => new AppError(404, msg);
  static conflict = (msg: string) => new AppError(409, msg);
}
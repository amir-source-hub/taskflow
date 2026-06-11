import { AppError } from "../../../../shared/errors";

export class InvalidCredentialsError extends AppError {
  constructor() {
    super("Invalid email or password", 401, "INVALID_CREDENTIALS");
  }
}

export class EmailAlreadyExistsError extends AppError {
  constructor() {
    super("Email already in use", 409, "EMAIL_ALREADY_EXISTS");
  }
}

export class EmailNotVerifiedError extends AppError {
  constructor() {
    super("Please verify your email before logging in", 403, "EMAIL_NOT_VERIFIED");
  }
}

export class InvalidTokenError extends AppError {
  constructor() {
    super("Invalid or expired token", 401, "INVALID_TOKEN");
  }
}

export class UserEmailAlreadyExistsError extends Error {
  constructor() {
    super("User with this email already exists");
  }
}

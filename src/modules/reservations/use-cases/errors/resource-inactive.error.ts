export class ResourceInactiveError extends Error {
  constructor() {
    super("The submitted appeal is inactive");
  }
}

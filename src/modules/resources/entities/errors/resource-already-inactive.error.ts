export class ResourceAlreadyInactiveError extends Error {
  constructor() {
    super("Resource is already active");
  }
}

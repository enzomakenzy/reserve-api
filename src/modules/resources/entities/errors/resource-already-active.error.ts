export class ResourceAlreadyActiveError extends Error {
  constructor() {
    super("Resource is already active");
  }
}

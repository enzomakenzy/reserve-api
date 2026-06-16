export class ResourceAlreadyUsedError extends Error {
  constructor() {
    super("The resource is already being used during the specified hours");
  }
}

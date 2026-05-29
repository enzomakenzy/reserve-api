import { CreateResourceData, Resource } from "../entities/resource";

export abstract class ResourcesRepository {
  abstract create(resource: CreateResourceData): Promise<Resource>;
}

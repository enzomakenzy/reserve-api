import { CreateResourceData, Resource, ResourceType } from "../entities/resource";

export interface FilterResourceParams {
  page: number;
  query?: string;
  type: "ALL" | ResourceType
}

export abstract class ResourcesRepository {
  abstract findMany(params: FilterResourceParams): Promise<{ items: Resource[], total: number }>;
  abstract create(resource: CreateResourceData): Promise<Resource>;
}

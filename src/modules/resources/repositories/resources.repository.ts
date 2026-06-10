import { CreateResourceData, Resource, ResourceType } from "../entities/resource";

export interface FilterResourceParams {
  page: number;
  query?: string;
  type?: ResourceType;
}

export abstract class ResourcesRepository {
  abstract findMany(params: FilterResourceParams): Promise<{ items: Resource[], total: number }>;
  abstract findById(id: string): Promise<Resource | null>;
  abstract save(resource: Resource): Promise<Resource>;
  abstract create(resource: CreateResourceData): Promise<Resource>;
}

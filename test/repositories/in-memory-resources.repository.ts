import { CreateResourceData, Resource } from "@/modules/resources/entities/resource";
import { ResourcesRepository } from "@/modules/resources/repositories/resources.repository";
import { randomUUID } from "crypto";

export class InMemoryResourcesRepository implements ResourcesRepository {
  public items: Resource[] = [];
  
  async create(data: CreateResourceData): Promise<Resource> {
    const resource: Resource = {
      ...data,
      id: randomUUID(),
      isActive: data.isActive ?? true,
      createdAt: new Date(),
    };

    this.items.push(resource);

    return resource;
  }
}

import { CreateResourceData, Resource } from "@/modules/resources/entities/resource";
import { FilterResourceParams, ResourcesRepository } from "@/modules/resources/repositories/resources.repository";
import { randomUUID } from "crypto";

export class InMemoryResourcesRepository implements ResourcesRepository {
  public items: Resource[] = [];

  async findMany({ page, query, type }: FilterResourceParams): Promise<{ items: Resource[]; total: number; }> {
    let filteredItems = this.items;
    
    if (query) {
      const lowerQuery = query.toLowerCase();

      filteredItems = this.items.filter((item) => item.name.toLowerCase().includes(lowerQuery));
    }
    
    if (type !== "ALL") {
      filteredItems = filteredItems.filter((item) => item.type === type);
    }
    
    const total = filteredItems.length;
    
    const itemsPerPage = 20;
    const safePage = Math.max(1, page);
    const startIndex = (safePage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;

    const items = filteredItems.slice(startIndex, endIndex);

    return { items, total };
  }
  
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

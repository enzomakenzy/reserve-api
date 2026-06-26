import { RESOURCES_PER_PAGE } from "@/common/constants/resources-per-page";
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
    
    if (type) {
      filteredItems = filteredItems.filter((item) => item.type === type);
    }
    
    const total = filteredItems.length;
    
    const safePage = Math.max(1, page);
    const startIndex = (safePage - 1) * RESOURCES_PER_PAGE;
    const endIndex = startIndex + RESOURCES_PER_PAGE;

    const items = filteredItems.slice(startIndex, endIndex);

    return { items, total };
  }
  
  async findById(id: string): Promise<Resource | null> {
    const resource = this.items.find((item) => item.id === id);

    if (!resource) {
      return null;
    }

    return resource;
  }

  async create(data: CreateResourceData): Promise<Resource> {
    const resource = Resource.create({
      id: randomUUID(),
      isActive: true,
      createdAt: new Date(),
      ...data
    });

    this.items.push(resource);
    
    return resource;
  }

  async save(resource: Resource): Promise<Resource> {
    const resourceIndex = this.items.findIndex((item) => item.id === resource.id);

    this.items[resourceIndex] = resource;

    return resource;
  }
}

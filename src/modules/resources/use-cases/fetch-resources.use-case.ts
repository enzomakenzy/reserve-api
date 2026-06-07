import { Injectable } from "@nestjs/common";
import { ResourcesRepository } from "../repositories/resources.repository";
import { Resource, ResourceType } from "../entities/resource";

interface FetchResourcesUseCaseRequest {
  page?: number;
  query?: string;
  type?: "ALL" | ResourceType;
}

interface FetchResourcesUseCaseResponse {
  meta: {
    page: number;
    perPage: number;
    total: number;
    totalPages: number;
  };
  resources: Resource[];
}

@Injectable() 
export class FetchResourcesUseCase {
  constructor(private resourcesRepository: ResourcesRepository) {}

  async execute({ page = 1, query, type = "ALL" }: FetchResourcesUseCaseRequest = {}): Promise<FetchResourcesUseCaseResponse> {
    if (page < 1) {
      page = 1;
    }
    
    const { items, total } = await this.resourcesRepository.findMany({ page, query, type });

    const itemsPerPage = 20;

    return {
      meta: {
        page,
        perPage: itemsPerPage,
        total: total,
        totalPages: Math.ceil(total / itemsPerPage)
      },
      resources: items
    };
  }
}

import { Injectable } from "@nestjs/common";
import { ResourcesRepository } from "../repositories/resources.repository";
import { Resource, ResourceType } from "../entities/resource";
import { RESOURCES_PER_PAGE } from "@/common/constants/resources-per-page";

interface FetchResourcesUseCaseRequest {
  page?: number;
  query?: string;
  type?: ResourceType;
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

  async execute({ page = 1, query, type }: FetchResourcesUseCaseRequest = {}): Promise<FetchResourcesUseCaseResponse> {
    if (page < 1) {
      page = 1;
    }
    
    const { items, total } = await this.resourcesRepository.findMany({ page, query, type });

    return {
      meta: {
        page,
        perPage: RESOURCES_PER_PAGE,
        total: total,
        totalPages: Math.ceil(total / RESOURCES_PER_PAGE)
      },
      resources: items
    };
  }
}
